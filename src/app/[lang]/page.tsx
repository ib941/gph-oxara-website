import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Building2, Cpu, MapPin, Globe2, Leaf, TrendingUp, Landmark } from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import Hero from "@/components/Hero";
import StatStrip from "@/components/StatStrip";
import SectionHeading from "@/components/SectionHeading";
import ServiceCards from "@/components/ServiceCards";
import ProcessSteps from "@/components/ProcessSteps";
import PartnersStrip from "@/components/PartnersStrip";
import CTABanner from "@/components/CTABanner";
import FadeUp from "@/components/FadeUp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.home.title,
    description: dict.meta.home.description,
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const pillarIcons = [MapPin, Globe2, Leaf];

  return (
    <>
      <Hero lang={lang} dict={dict} />
      <StatStrip stats={dict.home.stats} />

      {/* Who We Are & 3 Pillars */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <FadeUp className="lg:col-span-5">
              <SectionHeading
                eyebrow={dict.home.intro.eyebrow}
                title={dict.home.intro.title}
                subtitle={dict.home.intro.description}
              />
              <Link
                href={`/${lang}/about`}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0A2220] transition-colors hover:text-[#1DB954]"
              >
                <span>{dict.home.intro.learnMore}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </FadeUp>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {dict.home.intro.entities.map((entity, idx) => {
                const Icon = idx === 0 ? Building2 : Cpu;
                return (
                  <FadeUp key={entity.name} delay={idx * 0.08}>
                    <div className="flex h-full flex-col rounded-xl border border-[#E2E8E4] bg-[#F6F8F7] p-7">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#0A2220] text-[#22C55E]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 text-xl font-bold text-[#0A2220]">
                        {entity.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1DB954]">
                        {entity.role}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#3A4A3F]">
                        {entity.description}
                      </p>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid gap-6 border-t border-[#E2E8E4] pt-12 md:grid-cols-3">
            {dict.home.intro.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? Leaf;
              return (
                <FadeUp key={pillar.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-lg border border-[#E2E8E4] bg-[#F6F8F7] p-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0F2E2B] text-[#22C55E]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold text-[#0A2220]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#3A4A3F]">
                      {pillar.description}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Saudi Opportunity */}
      <section className="border-y border-white/10 bg-[#0F2E2B] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.saudiOpportunity.eyebrow}
            title={dict.home.saudiOpportunity.title}
            subtitle={dict.home.saudiOpportunity.subtitle}
            light
            className="mb-12 max-w-3xl"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.saudiOpportunity.metrics.map((metric, idx) => (
              <FadeUp key={metric.value} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-white/15 bg-[#0A2220] p-6">
                  <p className="text-3xl font-bold tracking-tight text-[#22C55E] sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {metric.label}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="mt-10">
            <div className="rounded-xl border border-white/15 bg-[#0A2220] p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#22C55E]">
                {dict.home.saudiOpportunity.targetsHeading}
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {dict.home.saudiOpportunity.targets.map((target) => (
                  <div
                    key={target.stream}
                    className="rounded-lg border border-white/10 bg-[#0F2E2B] p-5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                        {target.stream}
                      </span>
                      <span className="text-2xl font-bold text-[#22C55E]">
                        {target.value}
                      </span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#1DB954]"
                        style={{ width: `${target.percent}%` }}
                      />
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-white/75">
                      {target.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp className="mt-6">
            <div className="flex flex-col gap-3 rounded-xl border border-[#1DB954]/40 bg-[#1DB954]/10 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <p className="text-sm font-semibold leading-relaxed text-white">
                  {dict.home.saudiOpportunity.mwanNote}
                </p>
              </div>
            </div>
          </FadeUp>

          <p className="mt-5 text-xs text-white/55">
            {dict.home.saudiOpportunity.source}
          </p>
        </div>
      </section>

      {/* Global Market Trends */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.globalTrends.eyebrow}
            title={dict.home.globalTrends.title}
            subtitle={dict.home.globalTrends.subtitle}
            className="mb-12 max-w-3xl"
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dict.home.globalTrends.stats.map((stat, idx) => (
              <FadeUp
                key={stat.value}
                delay={idx * 0.05}
                className={idx === 4 ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <div className="flex h-full flex-col justify-between rounded-xl border border-[#E2E8E4] bg-[#F6F8F7] p-6 transition-colors hover:border-[#1DB954]">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-2xl font-bold tracking-tight text-[#0A2220] sm:text-3xl">
                      {stat.value}
                    </p>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0A2220] text-[#22C55E]">
                      <TrendingUp className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#3A4A3F]">
                    {stat.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#3A4A3F]/75">
            {dict.home.globalTrends.source}
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="border-y border-[#E2E8E4] bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={dict.home.servicesPreview.eyebrow}
              title={dict.home.servicesPreview.title}
              subtitle={dict.home.servicesPreview.subtitle}
            />
            <Link
              href={`/${lang}/services`}
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#0A2220]/20 bg-white px-5 py-3 text-sm font-semibold text-[#0A2220] transition-colors hover:border-[#1DB954] hover:text-[#1DB954]"
            >
              <span>{dict.home.servicesPreview.cta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <ServiceCards lang={lang} services={dict.services.coreServices} compact />
        </div>
      </section>

      {/* How We Work Preview */}
      <section className="bg-[#0A2220] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={dict.home.process.eyebrow}
              title={dict.home.process.title}
              subtitle={dict.home.process.subtitle}
              light
            />
            <Link
              href={`/${lang}/partners#process`}
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#1DB954] hover:text-[#22C55E]"
            >
              <span>{dict.home.process.cta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <ProcessSteps steps={dict.home.process.steps} dark />
        </div>
      </section>

      {/* Technology Partners Strip */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={dict.home.partnersPreview.eyebrow}
              title={dict.home.partnersPreview.title}
              subtitle={dict.home.partnersPreview.subtitle}
            />
            <Link
              href={`/${lang}/partners`}
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#0A2220]/20 px-5 py-3 text-sm font-semibold text-[#0A2220] transition-colors hover:border-[#1DB954] hover:text-[#1DB954]"
            >
              <span>{dict.home.partnersPreview.cta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <PartnersStrip lang={lang} partners={dict.partners.list} linkToPage />
        </div>
      </section>

      <CTABanner lang={lang} cta={dict.home.ctaBanner} />
    </>
  );
}
