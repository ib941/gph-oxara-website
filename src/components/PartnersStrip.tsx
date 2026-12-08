import Link from "next/link";
import { Globe2 } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import FadeUp from "./FadeUp";

export default function PartnersStrip({
  lang,
  partners,
  linkToPage = false,
}: {
  lang: Locale;
  partners: Dictionary["partners"]["list"];
  linkToPage?: boolean;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {partners.map((partner, idx) => {
        const content = (
          <div className="flex h-full flex-col justify-between rounded-lg border border-[#E2E8E4] bg-white p-6 transition-all hover:border-[#1DB954] hover:shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8E4] pb-3">
                <span className="text-lg font-bold tracking-tight text-[#0A2220]">
                  {partner.name}
                </span>
                <Globe2 className="h-4 w-4 shrink-0 text-[#1DB954]" aria-hidden="true" />
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#1DB954]">
                {partner.country}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#3A4A3F]">
                {partner.capability}
              </p>
            </div>
          </div>
        );

        return (
          <FadeUp key={partner.name} delay={idx * 0.05} className="h-full">
            {linkToPage ? (
              <Link href={`/${lang}/partners`} className="block h-full">
                {content}
              </Link>
            ) : (
              content
            )}
          </FadeUp>
        );
      })}
    </div>
  );
}
