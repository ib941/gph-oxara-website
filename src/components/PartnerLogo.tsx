export default function PartnerLogo({
  name,
  logo,
  className = "",
}: {
  name: string;
  logo: string | null;
  className?: string;
}) {
  if (!logo) {
    return (
      <span
        dir="ltr"
        className={`inline-flex h-10 items-center gap-2 rounded-md border border-[#0A2220]/15 bg-[#0A2220] px-3.5 text-sm font-extrabold tracking-[0.14em] text-white ${className}`}
      >
        <span className="h-3.5 w-1 rounded-full bg-[#1DB954]" aria-hidden="true" />
        <span>{name}</span>
      </span>
    );
  }

  const isLightArtwork = logo.includes("encina");

  if (isLightArtwork) {
    return (
      <span
        className={`inline-flex h-10 items-center justify-center rounded-md bg-[#0A2220] px-3.5 py-1.5 ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logo}
          alt={name}
          className="h-6 w-auto max-w-[130px] object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex h-10 items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt={name}
        className="h-9 w-auto max-w-[140px] object-contain"
      />
    </span>
  );
}
