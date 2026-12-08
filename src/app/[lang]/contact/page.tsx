import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Globe, Mail, Phone } from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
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
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { contact, brand } = dict;

  return (
    <>
      <PageHeader
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
        imageSrc="/images/about-cover.png"
      />

      <section className="bg-[#F6F8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <FadeUp className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-white/10 bg-[#0A2220] p-8 text-white">
                <Image
                  src="/images/gp-logo-stacked-light.png"
                  alt={brand.gph}
                  width={140}
                  height={110}
                  className="mb-5 h-16 w-auto object-contain"
                />
                <div className="mb-4 h-0.5 w-8 bg-[#1DB954]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-white">
                  {contact.detailsHeading}
                </h2>
                <p className="mt-2 text-sm text-white/75">{brand.combined}</p>

                <dl className="mt-8 space-y-6">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0F2E2B] text-[#22C55E]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">
                        {contact.labels.location}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-white">
                        {brand.location}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0F2E2B] text-[#22C55E]">
                      <Globe className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">
                        {contact.labels.website}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-white" dir="ltr">
                        {brand.website}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0F2E2B] text-[#22C55E]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">
                        {contact.labels.email}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-white" dir="ltr">
                        <a
                          href={`mailto:${brand.email}`}
                          className="hover:text-[#22C55E] transition-colors"
                        >
                          {brand.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0F2E2B] text-[#22C55E]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">
                        {contact.labels.phone}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-white" dir="ltr">
                        {brand.phone}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </FadeUp>

            <FadeUp delay={0.08} className="lg:col-span-7">
              <ContactForm formDict={contact.form} />
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
