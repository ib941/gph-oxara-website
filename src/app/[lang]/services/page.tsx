import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Leaf, CheckCircle2 } from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import ServiceCards from "@/components/ServiceCards";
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
    title: dict.meta.services.title,
    description: dict.meta.services.description,
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { services } = dict;

  return (
    <>
      <PageHeader
        eyebrow={services.eyebrow}
        title={services.title}
        subtitle={services.subtitle}
        imageSrc="/images/hero-cover.png"
      />

      {/* 6 Core Services */}
      <section className="bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServiceCards lang={lang} services={services.coreServices} />
        </div>
      </section>

      {/* What We Deliver Table */}
      <section className="border-t border-[#E2E8E4] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.whatWeDeliver.eyebrow}
            title={services.whatWeDeliver.title}
            subtitle={services.whatWeDeliver.subtitle}
            className="mb-10"
          />

          <FadeUp>
            <div className="overflow-x-auto rounded-xl border border-[#E2E8E4] bg-white shadow-xs">
              <table className="w-full min-w-[680px] border-collapse text-start">
                <thead>
                  <tr className="bg-[#0A2220] text-xs font-bold uppercase tracking-wider text-white">
                    <th className="px-6 py-4 text-start w-1/4">
                      {services.whatWeDeliver.columns.service}
                    </th>
                    <th className="px-6 py-4 text-start w-1/2">
                      {services.whatWeDeliver.columns.deliver}
                    </th>
                    <th className="px-6 py-4 text-start w-1/4">
                      {services.whatWeDeliver.columns.clients}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8E4] text-sm">
                  {services.whatWeDeliver.rows.map((row, idx) => (
                    <tr
                      key={row.service}
                      className={idx % 2 === 1 ? "bg-[#F6F8F7]/70" : "bg-white"}
                    >
                      <td className="px-6 py-4 font-bold text-[#0A2220] align-top">
                        {row.service}
                      </td>
                      <td className="px-6 py-4 leading-relaxed text-[#3A4A3F] align-top">
                        {row.deliver}
                      </td>
                      <td className="px-6 py-4 font-medium text-[#0F2E2B] align-top">
                        {row.clients}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Deep-Dive: 8 Waste-to-Value Solutions */}
      <section className="border-t border-[#E2E8E4] bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.wastePortfolio.eyebrow}
            title={services.wastePortfolio.title}
            subtitle={services.wastePortfolio.subtitle}
            className="mb-12"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.wastePortfolio.solutions.map((solution, idx) => (
              <FadeUp key={solution.title} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-[#E2E8E4] bg-white p-6 transition-colors hover:border-[#1DB954]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1DB954]">
                        {solution.tag}
                      </span>
                      <Leaf className="h-4 w-4 shrink-0 text-[#1DB954]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[#0A2220]">
                      {solution.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3A4A3F]">
                      {solution.description}
                    </p>
                  </div>
                  {solution.partner && (
                    <div className="mt-5 border-t border-[#E2E8E4] pt-3">
                      <span className="inline-block rounded bg-[#F6F8F7] px-2.5 py-1 text-xs font-semibold text-[#0F2E2B]">
                        {solution.partner}
                      </span>
                    </div>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="mt-12">
            <div className="rounded-xl border border-white/10 bg-[#0A2220] p-7 text-white sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#22C55E]">
                {services.wastePortfolio.outputsLabel}
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {services.wastePortfolio.outputs.map((output) => (
                  <div
                    key={output}
                    className="flex items-center gap-3 rounded-md border border-white/10 bg-[#0F2E2B] px-4 py-3 text-sm font-semibold text-white"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#22C55E]"
                      aria-hidden="true"
                    />
                    <span>{output}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <CTABanner lang={lang} cta={dict.home.ctaBanner} />
    </>
  );
}
