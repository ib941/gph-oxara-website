import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function BrandLogos({
  lang,
  gphLabel,
  oxaraLabel,
  size = "sm",
  variant = "horizontal",
}: {
  lang: Locale;
  gphLabel: string;
  oxaraLabel: string;
  size?: "sm" | "md";
  variant?: "horizontal" | "stacked";
}) {
  const oxaraHeight = size === "md" ? "h-7 sm:h-8" : "h-6 sm:h-7";
  const gphSrc =
    variant === "stacked"
      ? "/images/gp-logo-stacked-light.png"
      : "/images/gp-logo-horizontal-light.png";
  const gphClass =
    variant === "stacked"
      ? "h-14 sm:h-16 w-auto object-contain transition-opacity group-hover:opacity-90"
      : "h-8 sm:h-9 w-auto object-contain transition-opacity group-hover:opacity-90";
  const gphWidth = variant === "stacked" ? 160 : 220;
  const gphHeight = variant === "stacked" ? 120 : 56;

  return (
    <Link
      href={`/${lang}`}
      className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] rounded-md"
      aria-label={`${gphLabel} & ${oxaraLabel}`}
    >
      <Image
        src={gphSrc}
        alt={gphLabel}
        width={gphWidth}
        height={gphHeight}
        className={gphClass}
        priority={size === "sm"}
      />
      <span className="h-6 w-px bg-white/20" aria-hidden="true" />
      <span className="inline-flex items-center rounded bg-white/95 px-2.5 py-1 shadow-xs transition-colors group-hover:bg-white">
        <Image
          src="/images/oxara-logo.png"
          alt={oxaraLabel}
          width={140}
          height={57}
          className={`${oxaraHeight} w-auto object-contain`}
          priority={size === "sm"}
        />
      </span>
    </Link>
  );
}
