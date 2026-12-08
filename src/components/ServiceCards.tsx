import Link from "next/link";
import {
  Factory,
  LineChart,
  Handshake,
  Landmark,
  Briefcase,
  Recycle,
  ArrowRight,
} from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import FadeUp from "./FadeUp";

const iconMap = {
  "mega-projects": Factory,
  "investor-relations": LineChart,
  "deal-structuring": Handshake,
  "financial-advisory": Landmark,
  consultancy: Briefcase,
  "waste-transformation": Recycle,
} as const;

export default function ServiceCards({
  lang,
  services,
  compact = false,
}: {
  lang: Locale;
  services: Dictionary["services"]["coreServices"];
  compact?: boolean;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, idx) => {
        const Icon =
          iconMap[service.id as keyof typeof iconMap] ?? Briefcase;

        const cardBody = (
          <div className="group flex h-full flex-col justify-between rounded-lg border border-[#E2E8E4] bg-white p-7 transition-all duration-200 hover:border-[#1DB954] hover:shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#0A2220] text-[#22C55E] transition-colors group-hover:bg-[#1DB954] group-hover:text-[#0A2220]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold tracking-widest text-[#3A4A3F]/60">
                  {service.number}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0A2220] group-hover:text-[#0F2E2B]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3A4A3F]">
                {compact ? service.summary : service.description}
              </p>
            </div>
            {compact && (
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1DB954]">
                <span>{service.number}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>
        );

        return (
          <FadeUp key={service.id} delay={idx * 0.05} className="h-full">
            {compact ? (
              <Link href={`/${lang}/services#${service.id}`} className="block h-full">
                {cardBody}
              </Link>
            ) : (
              <div id={service.id} className="h-full scroll-mt-24">
                {cardBody}
              </div>
            )}
          </FadeUp>
        );
      })}
    </div>
  );
}
