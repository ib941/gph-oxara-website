import Link from "next/link";
import { MapPin, Globe, Mail, Phone } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import BrandLogos from "./BrandLogos";

export default function Footer({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const quickLinks = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/services`, label: dict.nav.services },
    { href: `/${lang}/team`, label: dict.nav.team },
    { href: `/${lang}/partners`, label: dict.nav.partners },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#0A2220] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <BrandLogos
              lang={lang}
              gphLabel={dict.brand.gph}
              oxaraLabel={dict.brand.oxara}
              size="md"
              variant="stacked"
            />
            <p className="max-w-md text-sm leading-relaxed text-white/75">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
              {dict.footer.quickLinks}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-white/80">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#22C55E]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
              {dict.footer.contact}
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>{dict.brand.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span dir="ltr">{dict.brand.website}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <a
                  href={`mailto:${dict.brand.email}`}
                  dir="ltr"
                  className="hover:text-[#22C55E] transition-colors"
                >
                  {dict.brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span dir="ltr">{dict.brand.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {dict.brand.combined}. {dict.footer.rights}
          </p>
          <p>{dict.brand.location}</p>
        </div>
      </div>
    </footer>
  );
}
