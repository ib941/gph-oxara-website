import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function BrandLogos({
  lang,
  gphLabel,
  size = "sm",
  variant = "horizontal",
}: {
  lang: Locale;
  gphLabel: string;
  size?: "sm" | "md";
  variant?: "horizontal" | "stacked";
}) {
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
      className="inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] rounded-md"
      aria-label={gphLabel}
    >
      <Image
        src={gphSrc}
        alt={gphLabel}
        width={gphWidth}
        height={gphHeight}
        className={gphClass}
        priority={size === "sm"}
      />
    </Link>
  );
}
