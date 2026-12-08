export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <div className="flex items-center gap-3 mb-3">
        <span className="h-0.5 w-8 bg-[#1DB954]" aria-hidden="true" />
        <span
          className={`text-xs font-semibold uppercase tracking-[0.16em] ${
            light ? "text-[#22C55E]" : "text-[#1DB954]"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#0A2220]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-white/75" : "text-[#3A4A3F]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
