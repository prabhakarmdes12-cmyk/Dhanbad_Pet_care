import { PawGlyph } from "@/components/art/paw-divider";

/**
 * PawPattern — seamless paw-print pattern for panels (SVG <pattern>).
 * Give each instance a unique `id` when more than one appears on a page.
 */
export function PawPattern({
  id = "paw-pat",
  className = "",
  opacity = 0.14,
}: {
  id?: string;
  className?: string;
  opacity?: number;
}) {
  return (
    <svg aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} role="presentation">
      <defs>
        <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
          <g transform="translate(14 12) scale(1.15)" opacity={opacity}>
            <PawGlyph className="fill-current" />
          </g>
          <g transform="translate(48 46) scale(0.85)" opacity={opacity * 0.8}>
            <PawGlyph className="fill-current" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
