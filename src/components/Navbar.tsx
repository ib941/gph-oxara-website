"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import BrandLogos from "./BrandLogos";

export default function Navbar({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const mobileOpen = openedPath === pathname;

  const otherLang: Locale = lang === "en" ? "ar" : "en";

  const switchedPath = (() => {
    if (!pathname) return `/${otherLang}`;
    const segments = pathname.split("/");
    if (segments[1] === "en" || segments[1] === "ar") {
      segments[1] = otherLang;
      return segments.join("/") || `/${otherLang}`;
    }
    return `/${otherLang}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
  })();

  const navItems = [
    { href: `/${lang}`, label: dict.nav.home, exact: true },
    { href: `/${lang}/about`, label: dict.nav.about, exact: false },
    { href: `/${lang}/services`, label: dict.nav.services, exact: false },
    { href: `/${lang}/team`, label: dict.nav.team, exact: false },
    { href: `/${lang}/partners`, label: dict.nav.partners, exact: false },
    { href: `/${lang}/contact`, label: dict.nav.contact, exact: false },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href || pathname === `${href}/`;
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A2220]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogos
          lang={lang}
          gphLabel={dict.brand.gph}
          oxaraLabel={dict.brand.oxara}
        />

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active
                    ? "text-white"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-1 h-0.5 bg-[#1DB954]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={switchedPath}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/90 transition-colors hover:border-[#1DB954] hover:text-white"
            aria-label={`Switch language to ${dict.nav.switchLangLabel}`}
          >
            <Globe className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
            <span>{dict.nav.switchLang}</span>
          </Link>
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center justify-center rounded-md bg-[#1DB954] px-4 py-2 text-sm font-semibold text-[#0A2220] transition-colors hover:bg-[#22C55E]"
          >
            {dict.nav.cta}
          </Link>
        </div>

        <div className="flex items-center gap-2.5 lg:hidden">
          <Link
            href={switchedPath}
            className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1.5 text-xs font-semibold text-white"
            aria-label={`Switch language to ${dict.nav.switchLangLabel}`}
          >
            <Globe className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
            <span>{dict.nav.switchLang}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpenedPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex items-center justify-center rounded-md border border-white/15 p-2 text-white hover:bg-white/10"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A2220] px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenedPath(null)}
                  className={`rounded-md px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#0F2E2B] text-[#22C55E]"
                      : "text-white/85 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={`/${lang}/contact`}
              onClick={() => setOpenedPath(null)}
              className="mt-3 inline-flex items-center justify-center rounded-md bg-[#1DB954] px-4 py-3 text-sm font-semibold text-[#0A2220] hover:bg-[#22C55E]"
            >
              {dict.nav.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
