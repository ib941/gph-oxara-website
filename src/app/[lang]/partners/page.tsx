import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Factory,
  Building2,
  Landmark,
  Zap,
  Recycle,
  Briefcase,
  Shield,
  Globe2,
} from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import ProcessSteps from "@/components/ProcessSteps";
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
    title: dict.meta.partners.title,
    description: dict.meta.partners.description,
  };
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { partners, home } = dict;

  const sectorIcons = [
    Factory,
    Building2,
    Landmark,
    Zap,
    Recycle,
    Briefcase,
    Shield,
  ];

  return (
    <>
      <PageHeader
        eyebrow={partners.eyebrow}
        title={partners.title}
        subtitle={partners.subtitle}
        imageSrc="/images/hero-cover.png"
      />

      {/* Global Technology Partners */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={partners.eyebrow}
            title={partners.networkHeading}
            className="mb-12"
          />

          <div className="overflow-hidden rounded-xl border border-[#E2E8E4]">
            <div className="divide-y divide-[#E2E8E4]">
              {partners.list.map((partner, idx) => (
                <FadeUp key={partner.name} delay={idx * 0.05}>
                  <div className="grid gap-4 bg-white p-6 transition-colors hover:bg-[#F6F8F7] md:grid-cols-12 md:items-center md:px-8">
                    <div className="md:col-span-3 flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0A2220] text-[#22C55E]">
                        <Globe2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#0A2220]">
                          {partner.name}
                        </h3>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#1DB954]">
                          {partner.country}
                        </p>
                      </div>
                    </div>
                    <div className="md:col-span-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#3A4A3F]/70">
                        {partner.focus}
                      </p>
                    </div>
                    <div className="md:col-span-6">
                      <p className="text-sm leading-relaxed text-[#3A4A3F]">
                        {partner.capability}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7 Sectors We Serve */}
      <section className="border-y border-[#E2E8E4] bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={partners.eyebrow}
            title={partners.sectorsHeading}
            subtitle={partners.sectorsSubtitle}
            className="mb-12"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.sectors.map((sector, idx) => {
              const Icon = sectorIcons[idx] ?? Factory;
              return (
                <FadeUp key={sector.title} delay={idx * 0.04}>
                  <div className="flex h-full flex-col rounded-lg border border-[#E2E8E4] bg-white p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#0F2E2B] text-[#22C55E]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#0A2220]">
                      {sector.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3A4A3F]">
                      {sector.description}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full 6-Step Deal Lifecycle */}
      <section id="process" className="scroll-mt-24 bg-[#0A2220] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={home.process.eyebrow}
            title={home.process.title}
            subtitle={home.process.subtitle}
            light
            className="mb-12"
          />
          <ProcessSteps steps={home.process.steps} dark />
        </div>
      </section>

      <CTABanner lang={lang} cta={home.ctaBanner} />
    </>
  );
}
