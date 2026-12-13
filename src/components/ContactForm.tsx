"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";

type FormValues = {
  name: string;
  company: string;
  email: string;
  role: string;
  message: string;
  website_url: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

export default function ContactForm({
  formDict,
}: {
  formDict: Dictionary["contact"]["form"];
}) {
  const defaultRole = formDict.roles[0]?.value ?? "Investor";

  const [values, setValues] = useState<FormValues>({
    name: "",
    company: "",
    email: "",
    role: defaultRole,
    message: "",
    website_url: "",
  });

  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const validate = (v: FormValues): FormErrors => {
    const errs: FormErrors = {};
    const trimmedName = v.name.trim();
    const trimmedCompany = v.company.trim();
    const trimmedEmail = v.email.trim();
    const trimmedMessage = v.message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      errs.name = formDict.errors.name;
    }
    if (trimmedCompany.length > 120) {
      errs.company = formDict.errors.company;
    }
    if (trimmedEmail.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errs.email = formDict.errors.email;
    }
    if (trimmedMessage.length < 10 || trimmedMessage.length > 3000) {
      errs.message = formDict.errors.message;
    }
    return errs;
  };

  const errors = validate(values);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (serverError) setServerError(null);
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setTouched({
      name: true,
      company: true,
      email: true,
      role: true,
      message: true,
    });
    setServerError(null);

    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          role: values.role,
          message: values.message.trim(),
          website_url: values.website_url,
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          setServerError(formDict.errorRateLimit);
        } else {
          setServerError(formDict.errorGeneric);
        }
        return;
      }

      setValues({
        name: "",
        company: "",
        email: "",
        role: defaultRole,
        message: "",
        website_url: "",
      });
      setTouched({});
      setSubmitted(true);
    } catch {
      setServerError(formDict.errorGeneric);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues({
      name: "",
      company: "",
      email: "",
      role: defaultRole,
      message: "",
      website_url: "",
    });
    setTouched({});
    setServerError(null);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#1DB954]/40 bg-[#F6F8F7] p-8 sm:p-10 text-center"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1DB954]/15 text-[#1DB954]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-[#0A2220]">
          {formDict.success.title}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#3A4A3F]">
          {formDict.success.body}
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center justify-center rounded-md bg-[#0A2220] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1DB954] hover:text-[#0A2220]"
        >
          {formDict.success.reset}
        </button>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0A2220] placeholder:text-[#3A4A3F]/50 focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-600 focus:border-red-600 focus:ring-red-600/20"
        : "border-[#E2E8E4] focus:border-[#1DB954] focus:ring-[#1DB954]/20"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-xl border border-[#E2E8E4] bg-white p-6 shadow-xs sm:p-8 space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#0A2220]">{formDict.heading}</h2>
        <p className="mt-1 text-sm text-[#3A4A3F]">{formDict.subheading}</p>
      </div>

      {/* Honeypot field for automated bot filtering */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website-url">Website</label>
        <input
          id="contact-website-url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website_url}
          onChange={(e) => handleChange("website_url", e.target.value)}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
            {formDict.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            maxLength={100}
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            placeholder={formDict.namePlaceholder}
            aria-invalid={Boolean(touched.name && errors.name)}
            className={inputClass(Boolean(touched.name && errors.name))}
          />
          {touched.name && errors.name && (
            <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
            {formDict.company}
          </label>
          <input
            id="contact-company"
            name="organization"
            type="text"
            maxLength={120}
            autoComplete="organization"
            value={values.company}
            onChange={(e) => handleChange("company", e.target.value)}
            onBlur={() => handleBlur("company")}
            placeholder={formDict.companyPlaceholder}
            aria-invalid={Boolean(touched.company && errors.company)}
            className={inputClass(Boolean(touched.company && errors.company))}
          />
          {touched.company && errors.company && (
            <p className="mt-1.5 text-xs text-red-700">{errors.company}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
            {formDict.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            maxLength={150}
            dir="ltr"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            placeholder={formDict.emailPlaceholder}
            aria-invalid={Boolean(touched.email && errors.email)}
            className={inputClass(Boolean(touched.email && errors.email))}
          />
          {touched.email && errors.email && (
            <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-role" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
            {formDict.role}
          </label>
          <select
            id="contact-role"
            name="role"
            value={values.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className={inputClass(false)}
          >
            {formDict.roles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#0A2220]">
          {formDict.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          maxLength={3000}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          placeholder={formDict.messagePlaceholder}
          aria-invalid={Boolean(touched.message && errors.message)}
          className={inputClass(Boolean(touched.message && errors.message))}
        />
        {touched.message && errors.message && (
          <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1DB954] px-6 py-3.5 text-sm font-semibold text-[#0A2220] transition-colors hover:bg-[#22C55E] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        )}
        <span>{isSubmitting ? formDict.submitting : formDict.submit}</span>
      </button>
    </form>
  );
}
