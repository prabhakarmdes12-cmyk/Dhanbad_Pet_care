/** Small paw glyph reused across artwork. */
export function PawGlyph({ className = "" }: { className?: string }) {
  return (
    <g className={className} transform="translate(-12 -12)">
      <ellipse cx="12" cy="16" rx="8" ry="7" />
      <circle cx="4" cy="8" r="3.6" />
      <circle cx="10.5" cy="4.5" r="3.6" />
      <circle cx="17.5" cy="5" r="3.6" />
      <circle cx="23" cy="10.5" r="3.4" />
    </g>
  );
}

/**
 * PawDivider — a walking trail of paw prints between sections.
 * Prints pop in one after another (staggered), alternating tilt.
 */
export function PawDivider({ count = 5, className = "" }: { count?: number; className?: string }) {
  const paws = Array.from({ length: count }, (_, i) => i);
  return (
    <div className={`flex justify-center ${className}`} aria-hidden>
      <svg viewBox={`0 0 ${count * 56} 44`} className="h-9 w-auto" role="presentation">
        {paws.map((i) => {
          const x = 28 + i * 56;
          const tilt = i % 2 === 0 ? -14 : 12;
          const isHeart = i === Math.floor(count / 2);
          return (
            <g
              key={i}
              className="paw-pop"
              style={{ transformOrigin: `${x}px 22px`, animationDelay: `${i * 0.14}s` }}
            >
              <g transform={`translate(${x} 22) rotate(${tilt})`}>
                {isHeart ? (
                  <path
                    d="M 0 6 C 0 1.5, 6 -3, 10 1 C 14 -3, 20 1.5, 20 6 C 20 13, 10 20, 10 20 C 10 20, 0 13, 0 6 Z"
                    className="fill-accent/85"
                    transform="translate(-10 -10) scale(1.1)"
                  />
                ) : (
                  <PawGlyph className={i % 2 === 0 ? "fill-primary/55" : "fill-accent/55"} />
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
