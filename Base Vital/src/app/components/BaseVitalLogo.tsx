interface BaseVitalLogoProps {
  size?: number;
  className?: string;
}

export function BaseVitalLogo({ size = 144, className = "" }: BaseVitalLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Tile: white → very light cool-gray */}
        <linearGradient id="bv-bg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E8EFF9" />
        </linearGradient>

        {/* Circle: bright top-left → deep navy */}
        <radialGradient id="bv-circle" cx="36%" cy="30%" r="70%" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor="#2B72CC" />
          <stop offset="45%"  stopColor="#1A52A0" />
          <stop offset="100%" stopColor="#0F3D75" />
        </radialGradient>

        {/* Circle subtle highlight overlay */}
        <radialGradient id="bv-glow" cx="35%" cy="28%" r="55%" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"    />
        </radialGradient>

        {/* Shield: accent blue → deep blue */}
        <linearGradient id="bv-shield" x1="50" y1="60" x2="50" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#4B96FA" />
          <stop offset="100%" stopColor="#1248A0" />
        </linearGradient>

        {/* Shield inner highlight */}
        <linearGradient id="bv-shield-hl" x1="50" y1="60" x2="50" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"    />
        </linearGradient>

        {/* Tile drop shadow */}
        <filter id="bv-tile-shadow" x="-6%" y="-6%" width="112%" height="116%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="3.5" floodColor="#0C3060" floodOpacity="0.22" />
          <feDropShadow dx="0" dy="0.5" stdDeviation="1"   floodColor="#000000" floodOpacity="0.07" />
        </filter>

        {/* Circle inset shadow */}
        <filter id="bv-circle-shadow" x="-12%" y="-12%" width="124%" height="124%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#081E44" floodOpacity="0.40" />
        </filter>

        {/* Shield shadow */}
        <filter id="bv-shield-shadow" x="-25%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#081E44" floodOpacity="0.50" />
        </filter>

        {/* Clip figures to circle */}
        <clipPath id="bv-clip">
          <circle cx="50" cy="46" r="32" />
        </clipPath>
      </defs>

      {/* ─── Rounded-square tile ─── */}
      <rect
        x="3" y="3" width="94" height="94" rx="20"
        fill="url(#bv-bg)"
        filter="url(#bv-tile-shadow)"
      />
      {/* Top-left neumorphic highlight */}
      <rect
        x="3" y="3" width="94" height="94" rx="20"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      {/* Bottom-right neumorphic shadow edge */}
      <path
        d="M 97 28 Q 97 97 28 97"
        stroke="#B8CCDF"
        strokeWidth="1"
        strokeOpacity="0.55"
        fill="none"
      />

      {/* ─── Main circle ─── */}
      <circle
        cx="50" cy="46" r="32"
        fill="url(#bv-circle)"
        filter="url(#bv-circle-shadow)"
      />
      {/* Accent outline ring */}
      <circle
        cx="50" cy="46" r="32"
        fill="none"
        stroke="#3B82F6"
        strokeWidth="1.1"
        strokeOpacity="0.55"
      />
      {/* Inner radial highlight */}
      <circle cx="50" cy="46" r="32" fill="url(#bv-glow)" />
      {/* Inner top highlight arc */}
      <ellipse
        cx="41" cy="31" rx="13" ry="7"
        fill="white"
        fillOpacity="0.10"
      />

      {/* ─── Three human silhouettes (clipped) ─── */}
      <g clipPath="url(#bv-clip)">

        {/* Left person */}
        <circle cx="34" cy="35.5" r="4.3" fill="white" fillOpacity="0.72" />
        <path
          d="M24.5,58 Q24.5,44.5 34,44.5 Q43.5,44.5 43.5,58 Z"
          fill="white"
          fillOpacity="0.72"
        />

        {/* Right person */}
        <circle cx="66" cy="35.5" r="4.3" fill="white" fillOpacity="0.72" />
        <path
          d="M56.5,58 Q56.5,44.5 66,44.5 Q75.5,44.5 75.5,58 Z"
          fill="white"
          fillOpacity="0.72"
        />

        {/* Center person (foreground) */}
        <circle cx="50" cy="30" r="6" fill="white" />
        <path
          d="M39,58 Q39,42.5 50,42.5 Q61,42.5 61,58 Z"
          fill="white"
        />
      </g>

      {/* ─── Shield badge ─── */}
      {/* Main shield shape */}
      <path
        d="M50,60.5 L62,65.5 L62,76.5 Q50,84.5 38,76.5 L38,65.5 Z"
        fill="url(#bv-shield)"
        filter="url(#bv-shield-shadow)"
      />
      {/* Shield highlight overlay */}
      <path
        d="M50,60.5 L62,65.5 L62,76.5 Q50,84.5 38,76.5 L38,65.5 Z"
        fill="url(#bv-shield-hl)"
      />
      {/* Shield border */}
      <path
        d="M50,60.5 L62,65.5 L62,76.5 Q50,84.5 38,76.5 L38,65.5 Z"
        fill="none"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="0.8"
      />

      {/* White cross — vertical arm */}
      <rect x="47.5" y="65" width="5" height="14" rx="1.3" fill="white" />
      {/* White cross — horizontal arm */}
      <rect x="42.5" y="69.5" width="15" height="5" rx="1.3" fill="white" />

      {/* Tiny cross highlight */}
      <rect x="47.5" y="65" width="5" height="3" rx="1" fill="white" fillOpacity="0.45" />
    </svg>
  );
}
