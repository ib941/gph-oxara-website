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
} from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import PartnerLogo from "@/components/PartnerLogo";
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

      {/* Our Technology Partners */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={partners.eyebrow}
            title={partners.networkHeading}
            subtitle={partners.networkSubtitle}
            className="mb-12"
          />

          <FadeUp>
            <div className="overflow-x-auto rounded-xl border border-[#E2E8E4] bg-white shadow-xs">
              <table className="w-full min-w-[760px] border-collapse text-start">
                <thead>
                  <tr className="bg-[#0A2220] text-xs font-bold uppercase tracking-wider text-white">
                    <th className="px-6 py-4 text-start w-1/5">
                      {partners.tableHeaders.partner}
                    </th>
                    <th className="px-6 py-4 text-start w-[14%]">
                      {partners.tableHeaders.base}
                    </th>
                    <th className="px-6 py-4 text-start w-[36%]">
                      {partners.tableHeaders.technology}
                    </th>
                    <th className="px-6 py-4 text-start w-[30%]">
                      {partners.tableHeaders.credentials}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8E4] text-sm">
                  {partners.list.map((partner, idx) => (
                    <tr
                      key={partner.id}
                      className={idx % 2 === 1 ? "bg-[#F6F8F7]/70" : "bg-white"}
                    >
                      <td className="px-6 py-5 align-middle">
                        {partner.website ? (
                          <a
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={
                              lang === "ar"
                                ? `زيارة موقع ${partner.name}`
                                : `Visit ${partner.name} website`
                            }
                            title={partner.website}
                            className="inline-flex items-center rounded-md transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
                          >
                            <PartnerLogo name={partner.name} logo={partner.logo} />
                          </a>
                        ) : (
                          <PartnerLogo name={partner.name} logo={partner.logo} />
                        )}
                      </td>
                      <td className="px-6 py-5 align-middle">
                        <span className="inline-block rounded bg-[#F6F8F7] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1DB954]">
                          {partner.country}
                        </span>
                      </td>
                      <td className="px-6 py-5 leading-relaxed text-[#3A4A3F] align-middle">
                        {partner.technology}
                      </td>
                      <td className="px-6 py-5 leading-relaxed font-medium text-[#0F2E2B] align-middle">
                        {partner.credentials}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>

          <p className="mt-5 text-xs text-[#3A4A3F]/75">
            {partners.source}
          </p>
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
