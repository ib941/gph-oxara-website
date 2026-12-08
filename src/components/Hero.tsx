import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import FadeUp from "./FadeUp";

export default function Hero({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const { hero } = dict.home;

  return (
    <section className="relative overflow-hidden bg-[#0A2220] text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-cover.png"
          alt="Industrial mega project construction"
          fill
          priority
          className="object-cover object-center opacity-35"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#0A2220]/95 via-[#0F2E2B]/85 to-[#0A2220]/95"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
        <div className="max-w-3xl">
          <FadeUp>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-0.5 w-10 bg-[#1DB954]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E]">
                {hero.eyebrow}
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
              {hero.headline}
            </h1>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {hero.subheadline}
            </p>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={`/${lang}/services`}
                className="inline-flex items-center gap-2 rounded-md bg-[#1DB954] px-6 py-3.5 text-sm font-semibold text-[#0A2220] shadow-sm transition-colors hover:bg-[#22C55E]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#1DB954] hover:bg-white/10"
              >
                <span>{hero.secondaryCta}</span>
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
