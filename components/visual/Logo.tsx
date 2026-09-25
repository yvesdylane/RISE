interface LogoProps {
  className?: string;
  invert?: boolean;
}

export function Logo({ className = "", invert = false }: LogoProps) {
  const badgeFill = invert ? "transparent" : "var(--color-primary-container)";
  const badgeStroke = invert ? "var(--color-outline)" : "none";
  const wordmarkFill = invert ? "var(--color-on-surface)" : "var(--color-on-primary)";
  const accentFill = invert ? "var(--color-primary-container)" : "var(--color-on-primary)";

  return (
    <svg
      viewBox="0 0 168 48"
      className={className}
      aria-hidden="true"
      role="img"
      focusable="false"
    >
      <rect x="1" y="1" width="166" height="46" rx="23" fill={badgeFill} stroke={badgeStroke} strokeWidth="2" />
      <text
        x="24"
        y="30"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="21"
        letterSpacing="1"
        fill={wordmarkFill}
      >
        RISE
      </text>
      <path
        d="M134 10 l3.2 7.6 7.6 3.2 -7.6 3.2 -3.2 7.6 -3.2 -7.6 -7.6 -3.2 7.6 -3.2 Z"
        fill={accentFill}
      />
    </svg>
  );
}