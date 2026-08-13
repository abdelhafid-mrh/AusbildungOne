interface ZelligePatternProps {
  /** Must be unique per usage on a page — becomes the SVG <pattern> id. */
  id: string;
  colorA?: string;
  colorB?: string;
  opacity?: number;
  className?: string;
}

/**
 * Decorative interlocking-diamond background pattern, evoking Moroccan
 * zellige tilework. Purely presentational: absolutely positioned, full
 * coverage, no pointer events.
 */
export function ZelligePattern({
  id,
  colorA = "#C1272D",
  colorB = "#006233",
  opacity = 0.04,
  className = "",
}: ZelligePatternProps) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id={id}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path d="M28 0 L56 28 L28 56 L0 28 Z" fill={colorA} fillOpacity={opacity} />
          <path d="M28 12 L44 28 L28 44 L12 28 Z" fill={colorB} fillOpacity={opacity} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
