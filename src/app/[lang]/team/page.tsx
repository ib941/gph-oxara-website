import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import TeamSection from "@/components/TeamSection";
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
    title: dict.meta.team.title,
    description: dict.meta.team.description,
  };
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { team, about } = dict;

  return (
    <>
      <PageHeader
        eyebrow={team.eyebrow}
        title={team.title}
        subtitle={team.intro}
        imageSrc="/images/about-cover.png"
      />

      <section className="bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TeamSection team={team} />
        </div>
      </section>

      {/* Expertise at a Glance */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={team.expertiseSection.eyebrow}
            title={team.expertiseSection.title}
            className="mb-10"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.expertiseSection.items.map((item, idx) => (
              <FadeUp key={item} delay={idx * 0.04}>
                <div className="flex items-center justify-between rounded-lg border border-[#E2E8E4] bg-[#F6F8F7] px-5 py-4">
                  <span className="text-sm font-bold text-[#0A2220]">
                    {item}
                  </span>
                  <span className="text-xs font-bold text-[#1DB954]">
                    0{idx + 1}
                  </span>
                </div>
              </FadeUp>
            ))}
          </div>

          <div className="mt-14 border-t border-[#E2E8E4] pt-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1DB954]">
              {about.trackRecord.eyebrow}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {about.trackRecord.institutions.map((inst) => (
                <span
                  key={inst}
                  className="rounded-md border border-[#E2E8E4] bg-white px-4 py-2 text-xs font-semibold text-[#0A2220]"
                >
                  {inst}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner lang={lang} cta={dict.home.ctaBanner} />
    </>
  );
}
