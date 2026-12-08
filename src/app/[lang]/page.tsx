import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Building2, Cpu } from "lucide-react";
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

  return (
    <>
      <Hero lang={lang} dict={dict} />
      <StatStrip stats={dict.home.stats} />

      {/* Dual-Entity Overview */}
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
        </div>
      </section>

      {/* Services Preview */}
      <section className="border-y border-[#E2E8E4] bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end mb-12">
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
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end mb-12">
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

      {/* Partners Strip */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end mb-12">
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
