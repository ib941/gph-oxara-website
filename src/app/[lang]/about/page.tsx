import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Compass, Target, ShieldCheck, Globe2, Layers, Award, Check, Sparkles, Cpu } from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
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
    title: dict.meta.about.title,
    description: dict.meta.about.description,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { about } = dict;

  const pillarIcons = [ShieldCheck, Globe2, Layers, Award];

  return (
    <>
      <PageHeader
        eyebrow={about.eyebrow}
        title={about.title}
        subtitle={about.lead}
        imageSrc="/images/about-cover.png"
      />

      {/* Story & Integrated Platform */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeUp className="lg:col-span-5 space-y-5">
              <div className="h-0.5 w-10 bg-[#1DB954]" aria-hidden="true" />
              <h2 className="text-2xl font-bold tracking-tight text-[#0A2220] sm:text-3xl">
                {about.entitiesHeading}
              </h2>
              {about.storyParagraphs.map((para) => (
                <p
                  key={para}
                  className="text-base leading-relaxed text-[#3A4A3F]"
                >
                  {para}
                </p>
              ))}
            </FadeUp>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {about.entities.map((entity, idx) => (
                <FadeUp key={entity.name} delay={idx * 0.08}>
                  <div className="flex h-full flex-col rounded-xl border border-[#E2E8E4] bg-[#F6F8F7] p-7">
                    <div className="mb-4 flex h-14 items-center">
                      {idx === 0 ? (
                        <Image
                          src="/images/gp-logo-stacked.png"
                          alt={entity.name}
                          width={160}
                          height={112}
                          className="h-14 w-auto object-contain"
                        />
                      ) : (
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#0A2220] text-[#22C55E]">
                          <Cpu className="h-6 w-6" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-[#0A2220]">
                      {entity.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1DB954]">
                      {entity.subtitle}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {entity.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A4A3F]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1DB954]"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Overview Video */}
      <section className="border-t border-[#E2E8E4] bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              eyebrow={about.video.eyebrow}
              title={about.video.title}
              subtitle={about.video.subtitle}
              className="mb-10 max-w-3xl"
            />
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="w-full overflow-hidden rounded-none border border-[#0A2220]/15 bg-[#0A2220]">
              <video
                className="block aspect-video w-full bg-[#0A2220]"
                controls
                playsInline
                preload="metadata"
              >
                <source src="/videos/green-planet-overview.mp4" type="video/mp4" />
              </video>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-white/10 bg-[#0F2E2B] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <FadeUp>
              <div className="flex h-full flex-col rounded-xl border border-white/15 bg-[#0A2220] p-8 sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#1DB954]/15 text-[#22C55E]">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#22C55E]">
                  {about.vision.label}
                </p>
                <p className="mt-3 text-xl font-semibold leading-relaxed text-white sm:text-2xl">
                  {about.vision.text}
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <div className="flex h-full flex-col rounded-xl border border-white/15 bg-[#0A2220] p-8 sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#1DB954]/15 text-[#22C55E]">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#22C55E]">
                  {about.mission.label}
                </p>
                <p className="mt-3 text-xl font-semibold leading-relaxed text-white sm:text-2xl">
                  {about.mission.text}
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Why Us 4-Pillar Grid */}
      <section className="bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={about.whyUs.eyebrow}
            title={about.whyUs.title}
            className="mb-12"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.whyUs.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? ShieldCheck;
              return (
                <FadeUp key={pillar.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-lg border border-[#E2E8E4] bg-white p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#0A2220] text-[#22C55E]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-[#0A2220]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3A4A3F]">
                      {pillar.description}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Capabilities (7 items + Vision 2030 Callout) */}
      <section className="border-t border-[#E2E8E4] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={about.coreCapabilities.eyebrow}
            title={about.coreCapabilities.title}
            subtitle={about.coreCapabilities.subtitle}
            className="mb-12"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {about.coreCapabilities.items.map((capability, idx) => (
              <FadeUp key={capability} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-[#E2E8E4] bg-[#F6F8F7] p-6">
                  <span className="text-xs font-bold tracking-widest text-[#1DB954]">
                    0{idx + 1}
                  </span>
                  <p className="mt-4 text-sm font-bold leading-snug text-[#0A2220]">
                    {capability}
                  </p>
                </div>
              </FadeUp>
            ))}

            <FadeUp delay={0.3}>
              <div className="flex h-full flex-col justify-between rounded-lg border border-[#1DB954]/40 bg-[#0A2220] p-6 text-white">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#1DB954]/20 text-[#22C55E]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-base font-bold leading-snug text-[#22C55E]">
                  {about.coreCapabilities.vision2030Callout}
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Institutional Track Record Strip */}
      <section className="border-t border-[#E2E8E4] bg-[#F6F8F7] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={about.trackRecord.eyebrow}
            title={about.trackRecord.title}
            subtitle={about.trackRecord.subtitle}
            className="mb-10"
          />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {about.trackRecord.institutions.map((inst, idx) => (
              <FadeUp key={inst} delay={idx * 0.04}>
                <div className="flex h-full items-center border-s-2 border-[#1DB954] bg-white px-5 py-4 text-sm font-bold text-[#0A2220]">
                  {inst}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CTABanner lang={lang} cta={dict.home.ctaBanner} />
    </>
  );
}
