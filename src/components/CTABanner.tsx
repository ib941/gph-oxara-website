import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import FadeUp from "./FadeUp";

export default function CTABanner({
  lang,
  cta,
}: {
  lang: Locale;
  cta: Dictionary["home"]["ctaBanner"];
}) {
  return (
    <section className="bg-[#0F2E2B] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="flex flex-col justify-between gap-8 rounded-xl border border-white/15 bg-[#0A2220] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 h-0.5 w-10 bg-[#1DB954]" aria-hidden="true" />
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {cta.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                {cta.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center gap-2 rounded-md bg-[#1DB954] px-6 py-3.5 text-sm font-semibold text-[#0A2220] transition-colors hover:bg-[#22C55E]"
              >
                <span>{cta.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${lang}/team`}
                className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#1DB954] hover:bg-white/5"
              >
                {cta.secondaryCta}
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
