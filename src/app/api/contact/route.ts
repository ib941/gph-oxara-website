import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_ENTRIES = 1_000;

const ALLOWED_PROD_HOSTS = new Set(
  [
    "greenplanet.com.sa",
    "www.greenplanet.com.sa",
    process.env.VERCEL_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]
    .filter((host): host is string => Boolean(host))
    .map((host) => host.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase())
);

const ALLOWED_DEV_HOSTS = new Set(["localhost", "127.0.0.1"]);

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const contactSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    company: z.string().trim().max(120).optional().default(""),
    email: z.string().trim().email().max(150),
    role: z.enum(["Investor", "Project Owner", "Partner"]),
    message: z.string().trim().min(10).max(3000),
    website_url: z.string().max(200).optional().default(""),
  })
  .strict();

function isAllowedOrigin(originHeader: string | null): boolean {
  if (!originHeader) return false;
  try {
    const parsed = new URL(originHeader);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (ALLOWED_PROD_HOSTS.has(hostname)) {
      return parsed.protocol === "https:";
    }
    if (process.env.NODE_ENV !== "production" && ALLOWED_DEV_HOSTS.has(hostname)) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();

  if (rateLimitStore.size > RATE_LIMIT_MAX_ENTRIES) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request.headers.get("origin"))) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const clientIp = getClientIp(request);
  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSec) },
      }
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (!Number.isFinite(declaredLength) || declaredLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (!rawBody || Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (
    parsedJson &&
    typeof parsedJson === "object" &&
    "website_url" in parsedJson &&
    typeof (parsedJson as { website_url?: unknown }).website_url === "string" &&
    ((parsedJson as { website_url: string }).website_url.trim().length > 0)
  ) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const validation = contactSchema.safeParse(parsedJson);
  if (!validation.success) {
    return NextResponse.json(
      { error: "Please check your form inputs and try again." },
      { status: 400 }
    );
  }

  const { name, company, email, role, message } = validation.data;

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 500 }
    );
  }

  const safeSubjectName = stripHeaderBreaks(name);
  const safeSubjectRole = stripHeaderBreaks(role);
  const subject = `[Green Planet Inquiry - ${safeSubjectRole}] ${safeSubjectName}`;

  const escapedName = escapeHtml(safeSubjectName);
  const escapedCompany = escapeHtml(company ? stripHeaderBreaks(company) : "—");
  const escapedEmail = escapeHtml(stripHeaderBreaks(email));
  const escapedRole = escapeHtml(safeSubjectRole);
  const escapedMessageHtml = escapeHtml(message).replace(/\r?\n/g, "<br />");

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F6F8F7;font-family:Arial,Helvetica,sans-serif;color:#0A2220;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#ffffff;border:1px solid #E2E8E4;border-radius:8px;overflow:hidden;">
      <tr>
        <td style="background-color:#0A2220;padding:24px 28px;border-bottom:3px solid #1DB954;">
          <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#22C55E;">
            Green Planet Holding
          </p>
          <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;color:#ffffff;">
            New Executive Website Inquiry
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:8px 0;width:140px;font-weight:700;color:#3A4A3F;vertical-align:top;">Name</td>
              <td style="padding:8px 0;color:#0A2220;">${escapedName}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;width:140px;font-weight:700;color:#3A4A3F;vertical-align:top;">Company</td>
              <td style="padding:8px 0;color:#0A2220;">${escapedCompany}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;width:140px;font-weight:700;color:#3A4A3F;vertical-align:top;">Email</td>
              <td style="padding:8px 0;color:#0A2220;">${escapedEmail}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;width:140px;font-weight:700;color:#3A4A3F;vertical-align:top;">Role</td>
              <td style="padding:8px 0;color:#0A2220;">${escapedRole}</td>
            </tr>
          </table>
          <div style="margin-top:20px;padding-top:18px;border-top:1px solid #E2E8E4;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#3A4A3F;">
              Inquiry Details
            </p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#0A2220;">
              ${escapedMessageHtml}
            </p>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background-color:#F6F8F7;border-top:1px solid #E2E8E4;font-size:12px;color:#3A4A3F;">
          Submitted via www.greenplanet.com.sa · Reply directly to respond to ${escapedEmail}
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "Green Planet Holding — New Website Inquiry",
    "",
    `Name: ${safeSubjectName}`,
    `Company: ${company ? stripHeaderBreaks(company) : "—"}`,
    `Email: ${stripHeaderBreaks(email)}`,
    `Role: ${safeSubjectRole}`,
    "",
    "Inquiry Details:",
    message,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
      text,
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to send your message right now. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 502 }
    );
  }
}
