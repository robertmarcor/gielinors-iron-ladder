"use client";

interface GielinorLogoProps {
  size?: number;
  className?: string;
}

export default function GielinorLogo({ size = 96, className }: GielinorLogoProps) {
  const rungs = [37, 49, 61, 73, 85, 97];

  return (
    <svg
      width={size}
      height={Math.round(size * 1.22)}
      viewBox="0 0 100 122"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Gielinor's Iron Ladder — crest logo"
      className={className}
    >
      <defs>
        {/* Gold rim gradient — bright top, deep amber bottom */}
        <linearGradient id="gl-rim" x1="50" y1="5" x2="50" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#FFE066" />
          <stop offset="45%"  stopColor="#C9962A" />
          <stop offset="100%" stopColor="#4A2C06" />
        </linearGradient>

        {/* Ladder gradient — ashen base climbing to gold crown */}
        <linearGradient id="gl-ladder" x1="50" y1="104" x2="50" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#3A2205" />
          <stop offset="48%"  stopColor="#B87F1E" />
          <stop offset="100%" stopColor="#FFD700" />
        </linearGradient>

        {/* Bright accent for top-of-ladder gem */}
        <linearGradient id="gl-gem" x1="50" y1="22" x2="50" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#FFF5A0" />
          <stop offset="100%" stopColor="#C9962A" />
        </linearGradient>

        {/* Subtle gold glow */}
        <filter id="gl-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Softer glow for rim spikes */}
        <filter id="gl-spike-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="1.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Shield outer (gold gradient border) ─────────────── */}
      <path
        d="M7 18 L93 18 L93 76 Q80 113 50 121 Q20 113 7 76 Z"
        fill="url(#gl-rim)"
      />

      {/* ── Shield inner dark fill ───────────────────────────── */}
      <path
        d="M11 21 L89 21 L89 75 Q77 109 50 116 Q23 109 11 75 Z"
        fill="#10101C"
      />

      {/* ── Inner rim accent (faint gold border) ────────────── */}
      <path
        d="M14 24 L86 24 L86 74 Q74 106 50 112 Q26 106 14 74 Z"
        fill="none"
        stroke="#C9962A"
        strokeWidth="0.65"
        strokeOpacity="0.28"
      />

      {/* ── Crown spikes above shield top ───────────────────── */}
      {/* Centre spike — tallest, glowing */}
      <polygon
        points="50,4  46,18  50,15  54,18"
        fill="#FFE066"
        filter="url(#gl-spike-glow)"
      />
      {/* Inner flanks */}
      <polygon points="33,9  29,18  37,18" fill="#C9962A" opacity="0.85" />
      <polygon points="67,9  71,18  63,18" fill="#C9962A" opacity="0.85" />
      {/* Outer flanks */}
      <polygon points="17,13  13,18  21,18" fill="#9A7020" opacity="0.65" />
      <polygon points="83,13  87,18  79,18" fill="#9A7020" opacity="0.65" />

      {/* ── Ladder rails ────────────────────────────────────── */}
      <rect x="36.5" y="28" width="3.5"  height="76" rx="1" fill="url(#gl-ladder)" />
      <rect x="60"   y="28" width="3.5"  height="76" rx="1" fill="url(#gl-ladder)" />

      {/* ── Ladder rungs ────────────────────────────────────── */}
      {rungs.map((y) => (
        <rect key={y} x="36.5" y={y} width="27" height="2.8" rx="0.6" fill="url(#gl-ladder)" />
      ))}

      {/* ── Rivet dots at rung/rail junctions (top 2 rungs) ── */}
      <circle cx="36.5" cy={rungs[0] + 1.4} r="1.4" fill="#FFD700" opacity="0.55" />
      <circle cx="64"   cy={rungs[0] + 1.4} r="1.4" fill="#FFD700" opacity="0.55" />
      <circle cx="36.5" cy={rungs[1] + 1.4} r="1.4" fill="#C9962A" opacity="0.45" />
      <circle cx="64"   cy={rungs[1] + 1.4} r="1.4" fill="#C9962A" opacity="0.45" />

      {/* ── Crown gem at ladder apex ─────────────────────────── */}
      {/* Outer glow layer */}
      <polygon
        points="50,21  55,28  50,35  45,28"
        fill="#FFD700"
        opacity="0.25"
        filter="url(#gl-glow)"
      />
      {/* Gem body */}
      <polygon
        points="50,23  54.5,28  50,33  45.5,28"
        fill="url(#gl-gem)"
      />
      {/* Gem facet highlight */}
      <polygon
        points="50,23  54.5,28  50,28"
        fill="#FFF5B0"
        opacity="0.55"
      />

      {/* ── Bottom chain ring at shield tip ─────────────────── */}
      <ellipse cx="50" cy="109" rx="5.5" ry="2.8" fill="none" stroke="url(#gl-rim)" strokeWidth="1.6" />
      <ellipse cx="50" cy="109" rx="3.2" ry="1.6" fill="none" stroke="#C9962A" strokeWidth="0.7" strokeOpacity="0.4" />

      {/* ── Corner scroll flourishes ─────────────────────────── */}
      <path d="M16 29 Q19 23 25 27" fill="none" stroke="#C9962A" strokeWidth="1.1" strokeOpacity="0.5" strokeLinecap="round" />
      <path d="M84 29 Q81 23 75 27" fill="none" stroke="#C9962A" strokeWidth="1.1" strokeOpacity="0.5" strokeLinecap="round" />
    </svg>
  );
}
