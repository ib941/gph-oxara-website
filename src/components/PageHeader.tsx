import Image from "next/image";
import FadeUp from "./FadeUp";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  imageSrc = "/images/about-cover.png",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  imageSrc?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#0A2220] text-white border-b border-white/10">
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          className="object-cover object-center opacity-20"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0A2220]/90 via-[#0F2E2B]/90 to-[#0A2220]"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <FadeUp>
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-0.5 w-8 bg-[#1DB954]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E]">
                {eyebrow}
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.15]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
                {subtitle}
              </p>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
