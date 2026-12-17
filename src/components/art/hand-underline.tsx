/**
 * HandUnderline — a hand-drawn stroke that draws itself in beneath
 * the accent words of the headline.
 */
export function HandUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 22"
      preserveAspectRatio="none"
      aria-hidden
      className={`absolute -bottom-1 left-0 h-4 w-full ${className}`}
      role="presentation"
    >
      <path
        d="M 6 15 C 60 5, 150 4, 210 9 C 250 13, 280 11, 294 7"
        fill="none"
        className="art-draw stroke-honey-ink"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
