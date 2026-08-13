interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * AusbildungOne mark: a circle split down the middle — Moroccan red with a
 * five-pointed star on the left, the German flag's three stripes on the
 * right — bridging the two countries the product connects.
 */
export function Logo({ size = 40, className }: LogoProps) {
  const gradientId = "logo-inner-glow";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="AusbildungOne"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <title>AusbildungOne</title>
      <defs>
        <clipPath id="logo-circle-clip">
          <circle cx="50" cy="50" r="47" />
        </clipPath>
        <radialGradient id={gradientId} cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g clipPath="url(#logo-circle-clip)">
        {/* Left half — Morocco */}
        <rect x="0" y="0" width="50" height="100" fill="#C1272D" />
        <path
          d="M25.00,36.00 L28.23,45.55 L38.32,45.67 L30.23,51.70 L33.23,61.33 L25.00,55.50 L16.77,61.33 L19.77,51.70 L11.69,45.67 L21.77,45.55 Z"
          fill="#006233"
        />

        {/* Right half — Germany, three horizontal stripes */}
        <rect x="50" y="0" width="50" height="33.34" fill="#1A1A1A" />
        <rect x="50" y="33.33" width="50" height="33.34" fill="#CC0000" />
        <rect x="50" y="66.66" width="50" height="33.34" fill="#FFCE00" />

        {/* Inner glow */}
        <circle cx="50" cy="50" r="47" fill={`url(#${gradientId})`} />
      </g>

      {/* Divider between the two halves */}
      <line x1="50" y1="2" x2="50" y2="98" stroke="#ffffff" strokeWidth="1" />

      {/* Outer ring */}
      <circle
        cx="50"
        cy="50"
        r="48.5"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.1"
        strokeWidth="2"
      />
    </svg>
  );
}
