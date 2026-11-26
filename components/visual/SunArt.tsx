import { faces } from "@/lib/media";

/** [radius, angle in degrees] for each face around the rising sun. */
const seats: [number, number][] = [
  [340, -125], [340, -90], [340, -55],
  [290, -140], [290, -108], [290, -72], [290, -40],
];
const CX = 250;
const CY = 520;

export function SunArt() {
  return (
    <svg viewBox="0 0 500 500" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <radialGradient id="sun-grad" cx="50%" cy="100%" r="100%">
          <stop offset="0" stopColor="#bfdbfe" />
          <stop offset=".55" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#2563eb" />
        </radialGradient>
      </defs>
      {[340, 290, 240].map((r, n) => (
        <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#2563eb" strokeOpacity={0.18 + n * 0.1} strokeWidth={2} strokeDasharray="4 8" />
      ))}
      <circle cx={CX} cy={CY} r={230} fill="url(#sun-grad)" />
      <path d="M20 520a230 230 0 0 1 460 0" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />
      {seats.map(([r, deg], n) => {
        const a = (deg * Math.PI) / 180;
        const x = CX + r * Math.cos(a);
        const y = CY + r * Math.sin(a);
        const z = n < 3 ? 36 : 30;
        return (
          <g key={n} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            <clipPath id={`face-${n}`}>
              <circle r={z} />
            </clipPath>
            <circle r={z + 5} fill="#fff" />
            <image href={faces[n]} x={-z} y={-z} width={2 * z} height={2 * z} clipPath={`url(#face-${n})`} preserveAspectRatio="xMidYMid slice" />
          </g>
        );
      })}
    </svg>
  );
}
