interface HeroIllustrationProps {
  className?: string;
}

const SKIN = ["#d69a68", "#c07f52", "#9c6036"];
const HAIR = ["#2c211a", "#4a3226", "#17130f"];
const SHIRT = ["#2563eb", "#0f172a", "#f2a93b"];

interface FigureProps {
  x: number;
  skin: string;
  hair: string;
  shirt: string;
  scale: number;
  accessories?: "cap" | "headphones" | "glasses";
  phone?: boolean;
}

function Figure({ x, skin, hair, shirt, scale, accessories, phone }: FigureProps) {
  const headCx = x;
  const headCy = 260 * scale;
  const headR = 46 * scale;

  return (
    <g>
      <path
        d={`M ${x - 92 * scale} ${260 * scale} a ${92 * scale} ${104 * scale} 0 0 0 ${184 * scale} 0 Z`}
        fill={shirt}
      />
      <circle cx={headCx} cy={headCy} r={headR} fill={skin} />
      {accessories === "cap" ? (
        <g>
          <path
            d={`M ${headCx - headR} ${headCy - headR * 0.55} a ${headR} ${headR * 0.8} 0 0 1 ${headR * 2} 0 Q ${headCx + headR * 0.1} ${headCy - headR * 1.4} ${headCx + headR * 1.6} ${headCy - headR * 1.7} L ${headCx + headR * 1.4} ${headCy - headR} Q ${headCx} ${headCy - headR * 1.15} ${headCx - headR} ${headCy - headR * 0.55} Z`}
            fill={hair}
          />
        </g>
      ) : accessories === "headphones" ? (
        <g>
          <path
            d={`M ${headCx - headR * 1.15} ${headCy - headR * 0.2} a ${headR * 1.15} ${headR * 1.25} 0 0 1 ${headR * 2.3} 0`}
            fill="none"
            stroke={hair}
            strokeWidth={headR * 0.42}
            strokeLinecap="round"
          />
          <circle cx={headCx - headR * 1.15} cy={headCy - headR * 0.15} r={headR * 0.22} fill={hair} />
          <circle cx={headCx + headR * 1.15} cy={headCy - headR * 0.15} r={headR * 0.22} fill={hair} />
        </g>
      ) : (
        <path
          d={`M ${headCx - headR} ${headCy - headR * 0.1} a ${headR} ${headR * 0.9} 0 0 1 ${headR * 2} 0 Z`}
          fill={hair}
        />
      )}
      {accessories === "glasses" ? (
        <g stroke="#17324d" strokeWidth={4} fill="none">
          <rect x={headCx - headR * 0.85} y={headCy - headR * 0.25} width={headR * 0.75} height={headR * 0.5} rx={headR * 0.22} />
          <rect x={headCx + headR * 0.1} y={headCy - headR * 0.25} width={headR * 0.75} height={headR * 0.5} rx={headR * 0.22} />
          <path d={`M ${headCx - headR * 0.1} ${headCy - headR * 0.05} h ${headR * 0.2}`} />
        </g>
      ) : (
        <g stroke="#4d2c1a" strokeWidth={3.5} strokeLinecap="round" fill="none">
          <path d={`M ${headCx - headR * 0.28} ${headCy + headR * 0.15} a ${headR * 0.26} ${headR * 0.22} 0 0 0 ${headR * 0.56} 0`} />
        </g>
      )}
      {phone ? (
        <g transform={`translate(${x - 0} ${headCy + headR + 6})`}>
          <rect x={-34} y={-6} width={68} height={196} rx={16} fill="#0f172a" />
          <rect x={-27} y={2} width={54} height={172} rx={11} fill="#ffffff" />
          <rect x={-21} y={0} width={42} height={8} rx={4} fill="#dbe1ff" />
          <rect x={-21} y={14} width={42} height={26} rx={6} fill="#2563eb" />
          <rect x={-21} y={46} width={30} height={7} rx={3.5} fill="#c3c6d7" />
          <rect x={-21} y={58} width={42} height={7} rx={3.5} fill="#dbe1ff" />
          <rect x={-21} y={142} width={42} height={7} rx={3.5} fill="#dbe1ff" />
          <circle cx={0} cy={120} r={12} fill="#e0e3e5" />
        </g>
      ) : null}
      <g fill="#f9fafb" opacity="0.9">
        <circle cx={headCx + headR * 0.9} cy={headCy + headR * 1.7} r={headR * 0.16} />
        <circle cx={headCx + headR * 1.1} cy={headCy + headR * 2.1} r={headR * 0.1} opacity="0.7" />
      </g>
    </g>
  );
}

export function HeroIllustration({ className = "" }: HeroIllustrationProps) {
  return (
    <svg
      viewBox="0 0 1376 768"
      className={className}
      aria-hidden="true"
      role="img"
      focusable="false"
    >
      <defs>
        <radialGradient id="rise-glow" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1376" height="768" rx="56" fill="var(--color-surface-container-low)" />
      <rect x="0" y="0" width="1376" height="768" rx="56" fill="url(#rise-glow)" />

      <circle cx="688" cy="300" r="110" fill="#dbe1ff" opacity="0.5" />
      <circle cx="220" cy="620" r="70" fill="#2563eb" opacity="0.08" />
      <circle cx="1160" cy="560" r="90" fill="#0f172a" opacity="0.06" />

      <Figure x={330} skin={SKIN[0]} hair={HAIR[0]} shirt={SHIRT[0]} scale={1} />
      <Figure x={900} skin={SKIN[2]} hair={HAIR[2]} shirt={SHIRT[2]} scale={1} accessories="headphones" />
      <g transform="translate(70 30) scale(1.15)">
        <Figure x={609} skin={SKIN[1]} hair={HAIR[1]} shirt={SHIRT[1]} scale={1} accessories="cap" phone />
      </g>

      <path d="M -100 700 h 1576 v 140 a 90 90 0 0 0 -90 90 h -1396 a 90 90 0 0 0 -90 -90 Z" fill="var(--color-surface-container-lowest)" opacity="0.55" />

      <g fill="#2563eb" opacity="0.7">
        <path d="M 1180 130 l 8 19 19 8 -19 8 -8 19 -8 -19 -19 -8 19 -8 Z" />
        <path d="M 200 200 l 5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 Z" opacity="0.5" />
        <path d="M 1230 360 l 5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 Z" opacity="0.5" />
        <path d="M 140 420 l 6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 Z" opacity="0.35" />
      </g>
    </svg>
  );
}