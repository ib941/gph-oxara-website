import Link from "next/link";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import FadeUp from "./FadeUp";
import PartnerLogo from "./PartnerLogo";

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
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-6 lg:grid-cols-5">
      {partners.map((partner, idx) => {
        const spanClass =
          idx < 3
            ? "sm:col-span-2 lg:col-span-1"
            : "sm:col-span-3 lg:col-span-1";

        const content = (
          <div className="flex h-full flex-col justify-between rounded-lg border border-[#E2E8E4] bg-white p-6 transition-all hover:border-[#1DB954] hover:shadow-md">
            <div>
              <div className="flex h-14 items-center border-b border-[#E2E8E4] pb-3">
                <PartnerLogo name={partner.name} logo={partner.logo} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#0A2220]">
                  {partner.name}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1DB954]">
                  {partner.country}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3A4A3F]">
                {partner.capability}
              </p>
            </div>
          </div>
        );

        return (
          <FadeUp
            key={partner.id}
            delay={idx * 0.05}
            className={`h-full ${spanClass}`}
          >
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
