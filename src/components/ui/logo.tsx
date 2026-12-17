import Link from "next/link";

/** Dhanbad PetCare mark: evergreen paw toes + terracotta heart pad. */
export function PawMark({
  size = 36,
  className = "",
  mono = false,
}: {
  size?: number;
  className?: string;
  mono?: boolean;
}) {
  const toeFill = mono ? "currentColor" : "hsl(var(--accent-primary))";
  const padFill = mono ? "currentColor" : "hsl(var(--accent-warm))";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      className={className}
    >
      <g fill={toeFill}>
        <ellipse cx="8.5" cy="16.5" rx="4" ry="5.2" transform="rotate(-18 8.5 16.5)" />
        <ellipse cx="15.8" cy="10.8" rx="4.1" ry="5.5" transform="rotate(-6 15.8 10.8)" />
        <ellipse cx="24.2" cy="10.8" rx="4.1" ry="5.5" transform="rotate(6 24.2 10.8)" />
        <ellipse cx="31.5" cy="16.5" rx="4" ry="5.2" transform="rotate(18 31.5 16.5)" />
      </g>
      <path
        transform="translate(11.2 16.8) scale(0.72)"
        fill={padFill}
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      />
    </svg>
  );
}

export function Logo({
  href = "/",
  size = 36,
  tagline,
  className = "",
}: {
  href?: string;
  size?: number;
  tagline?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`flex items-center gap-2.5 ${className}`}>
      <PawMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-ink">
          Dhanbad<span className="text-primary">PetCare</span>
        </span>
        {tagline ? (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-muted">{tagline}</span>
        ) : null}
      </span>
    </Link>
  );
}
