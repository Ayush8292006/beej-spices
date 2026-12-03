import React from 'react';

/**
 * Subtle hand-drawn spice line-art SVGs rendered at ~6% opacity in section corners.
 */
export function SpiceCornerArt({
  type = 'chilli',
  className = '',
  color = 'currentColor',
}) {
  const commonProps = {
    fill: 'none',
    stroke: color,
    strokeWidth: '1.6',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (type === 'chilli') {
    return (
      <svg viewBox="0 0 180 180" className={`pointer-events-none select-none opacity-[0.06] ${className}`} {...commonProps}>
        <path d="M132 32C122 28 111 33 107 43C117 44 126 40 132 32Z" />
        <path d="M111 42C102 52 94 74 82 95C69 118 46 135 28 144C52 146 86 136 105 110C122 86 124 58 111 42Z" />
        <path d="M119 36C128 24 142 20 152 24" />
        <path d="M90 78C80 96 67 112 52 124" strokeDasharray="3 5" />
      </svg>
    );
  }

  if (type === 'turmeric') {
    return (
      <svg viewBox="0 0 180 180" className={`pointer-events-none select-none opacity-[0.06] ${className}`} {...commonProps}>
        <path d="M40 118C32 104 42 84 62 78C76 74 90 78 104 72C118 66 134 52 148 62C158 70 152 88 136 96C122 102 114 114 96 122C74 132 48 132 40 118Z" />
        <path d="M74 82C74 96 76 112 72 124" />
        <path d="M98 76C100 90 100 104 96 118" />
        <path d="M122 68C124 78 124 88 120 98" />
        <path d="M62 76C54 62 56 44 68 38C78 34 86 48 82 64" />
      </svg>
    );
  }

  if (type === 'cardamom') {
    return (
      <svg viewBox="0 0 180 180" className={`pointer-events-none select-none opacity-[0.06] ${className}`} {...commonProps}>
        <path d="M52 126C38 106 44 74 68 58C88 44 114 48 124 64C136 84 126 112 104 126C82 140 62 140 52 126Z" />
        <path d="M68 58C76 80 86 102 104 126" />
        <path d="M56 84C72 90 92 94 116 90" />
        <path d="M124 64L142 46" />
        <circle cx="132" cy="128" r="14" />
        <circle cx="132" cy="128" r="5" />
      </svg>
    );
  }

  // coriander seeds
  return (
    <svg viewBox="0 0 180 180" className={`pointer-events-none select-none opacity-[0.06] ${className}`} {...commonProps}>
      <circle cx="62" cy="68" r="24" />
      <path d="M62 44C54 58 54 78 62 92" />
      <path d="M62 44C70 58 70 78 62 92" />
      <circle cx="118" cy="96" r="28" />
      <path d="M118 68C108 84 108 108 118 124" />
      <path d="M118 68C128 84 128 108 118 124" />
      <circle cx="68" cy="134" r="18" />
      <path d="M68 116C62 126 62 142 68 152" />
    </svg>
  );
}

/**
 * Clean, agency-grade SVG pack mockup (stand-up pouch or glass spice jar)
 * used until real pack photography is supplied by Beej Spices.
 */
export function PackMockup({
  name = 'Turmeric Powder',
  hindiName = 'हल्दी पाउडर',
  size = '200g',
  packBg = '#B3261E',
  packText = '#FBF3E4',
  accentColor = '#E9A21B',
  packType = 'pouch',
  className = 'w-44 h-56',
}) {
  if (packType === 'jar') {
    return (
      <svg
        viewBox="0 0 220 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={`${name} ${size} jar mockup`}
      >
        <defs>
          <linearGradient id={`jarGlass-${name.replace(/\s/g, '')}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="78%" stopColor="#2A1A12" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.24" />
          </linearGradient>
        </defs>
        {/* Ground shadow */}
        <ellipse cx="110" cy="264" rx="64" ry="9" fill="#2A1A12" fillOpacity="0.18" />
        {/* Wooden / Soil Dark Lid */}
        <rect x="64" y="20" width="92" height="28" rx="8" fill="#2A1A12" />
        <rect x="64" y="38" width="92" height="10" fill="#3E281D" />
        <rect x="74" y="24" width="72" height="4" rx="2" fill="#E9A21B" fillOpacity="0.5" />
        {/* Jar Neck */}
        <rect x="72" y="48" width="76" height="14" fill="#F1E2C6" />
        {/* Jar Body */}
        <rect x="44" y="60" width="132" height="196" rx="26" fill={packBg} />
        {/* Inner glass texture/spice fill */}
        <rect x="44" y="60" width="132" height="196" rx="26" fill={`url(#jarGlass-${name.replace(/\s/g, '')})`} />
        {/* Cream Paper Label */}
        <rect x="52" y="92" width="116" height="132" rx="12" fill="#FBF3E4" />
        <rect x="52" y="92" width="116" height="22" rx="12" fill={accentColor} />
        <rect x="52" y="106" width="116" height="8" fill={accentColor} />
        {/* Label Header */}
        <text
          x="110"
          y="108"
          textAnchor="middle"
          fill="#2A1A12"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.8"
          fontFamily="DM Sans, sans-serif"
        >
          FARM TO KITCHEN
        </text>
        {/* Brand */}
        <text
          x="110"
          y="136"
          textAnchor="middle"
          fill="#B3261E"
          fontSize="20"
          fontWeight="700"
          fontFamily="Fraunces, Georgia, serif"
        >
          BEEJ
        </text>
        <text
          x="110"
          y="146"
          textAnchor="middle"
          fill="#2A1A12"
          fontSize="7"
          fontWeight="700"
          letterSpacing="2.6"
          fontFamily="DM Sans, sans-serif"
        >
          SPICES
        </text>
        {/* Hairline */}
        <line x1="76" y1="155" x2="144" y2="155" stroke="#E9A21B" strokeWidth="1.2" />
        {/* Product Name */}
        <text
          x="110"
          y="175"
          textAnchor="middle"
          fill="#2A1A12"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Fraunces, Georgia, serif"
        >
          {name}
        </text>
        <text
          x="110"
          y="191"
          textAnchor="middle"
          fill="#5C4133"
          fontSize="10"
          fontFamily="Tiro Devanagari Hindi, serif"
        >
          {hindiName}
        </text>
        {/* Weight pill */}
        <rect x="86" y="202" width="48" height="16" rx="8" fill="#2A1A12" />
        <text
          x="110"
          y="213"
          textAnchor="middle"
          fill="#FBF3E4"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="DM Sans, sans-serif"
        >
          {size}
        </text>
        {/* Glass highlight */}
        <path d="M58 76V236" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`${name} ${size} pouch mockup`}
    >
      <defs>
        <linearGradient id={`pouchSheen-${name.replace(/\s/g, '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#2A1A12" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      {/* Ground shadow */}
      <ellipse cx="110" cy="264" rx="70" ry="9" fill="#2A1A12" fillOpacity="0.18" />
      {/* Pouch Silhouette */}
      <path
        d="M44 26C44 20 49 16 55 16H165C171 16 176 20 176 26L184 242C184 252 174 258 162 258H58C46 258 36 252 36 242L44 26Z"
        fill={packBg}
      />
      <path
        d="M44 26C44 20 49 16 55 16H165C171 16 176 20 176 26L184 242C184 252 174 258 162 258H58C46 258 36 252 36 242L44 26Z"
        fill={`url(#pouchSheen-${name.replace(/\s/g, '')})`}
      />
      {/* Zip-lock ridge */}
      <line x1="46" y1="42" x2="174" y2="42" stroke="#FBF3E4" strokeOpacity="0.35" strokeWidth="1.5" />
      <line x1="46" y1="46" x2="174" y2="46" stroke="#2A1A12" strokeOpacity="0.2" strokeWidth="1" />
      {/* Tear notches */}
      <path d="M44 33L50 36L44 39" fill="#FBF3E4" fillOpacity="0.6" />
      <path d="M176 33L170 36L176 39" fill="#FBF3E4" fillOpacity="0.6" />

      {/* Cream Arch Label */}
      <path
        d="M50 94C50 74 76 60 110 60C144 60 170 74 170 94V228C170 234 165 238 159 238H61C55 238 50 234 50 228V94Z"
        fill="#FBF3E4"
      />
      {/* Top Sprout Dot */}
      <circle cx="110" cy="76" r="4" fill={accentColor} />
      {/* Brand Wordmark */}
      <text
        x="110"
        y="108"
        textAnchor="middle"
        fill="#B3261E"
        fontSize="23"
        fontWeight="700"
        fontFamily="Fraunces, Georgia, serif"
      >
        BEEJ
      </text>
      <text
        x="110"
        y="120"
        textAnchor="middle"
        fill="#2A1A12"
        fontSize="7.2"
        fontWeight="700"
        letterSpacing="2.8"
        fontFamily="DM Sans, sans-serif"
      >
        SPICES
      </text>

      {/* Gold Hairline */}
      <line x1="72" y1="130" x2="148" y2="130" stroke="#E9A21B" strokeWidth="1.4" />

      {/* Product Title */}
      <text
        x="110"
        y="153"
        textAnchor="middle"
        fill="#2A1A12"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="Fraunces, Georgia, serif"
      >
        {name.length > 18 ? name.slice(0, 17) + '…' : name}
      </text>
      <text
        x="110"
        y="171"
        textAnchor="middle"
        fill="#5C4133"
        fontSize="10"
        fontFamily="Tiro Devanagari Hindi, serif"
      >
        {hindiName}
      </text>

      {/* Traceable badge */}
      <text
        x="110"
        y="193"
        textAnchor="middle"
        fill="#2F5D3A"
        fontSize="5.3"
        fontWeight="700"
        letterSpacing="0.3"
        fontFamily="DM Sans, sans-serif"
      >
        TRACEABLE • NO ADDED COLOURS
      </text>

      {/* Weight pill */}
      <rect x="82" y="206" width="56" height="18" rx="9" fill="#2A1A12" />
      <text
        x="110"
        y="218"
        textAnchor="middle"
        fill="#E9A21B"
        fontSize="9"
        fontWeight="700"
        fontFamily="DM Sans, sans-serif"
      >
        {size}
      </text>
    </svg>
  );
}

/**
 * Seed-to-sprout-to-plant SVG illustration that grows smoothly as the user scrolls
 * through the 6-step Farm to Kitchen pinned story (progress: 0 to 1).
 */
export function GrowingPlantIllustration({ progress = 0, className = 'w-28 h-40' }) {
  const clamped = Math.max(0, Math.min(1, progress));
  const stemLength = Math.max(0, Math.min(1, (clamped - 0.1) / 0.65));
  const leftLeaf = Math.max(0, Math.min(1, (clamped - 0.25) / 0.25));
  const rightLeaf = Math.max(0, Math.min(1, (clamped - 0.4) / 0.25));
  const topLeaves = Math.max(0, Math.min(1, (clamped - 0.6) / 0.25));
  const pods = Math.max(0, Math.min(1, (clamped - 0.78) / 0.22));

  return (
    <svg
      viewBox="0 0 120 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soil Line */}
      <path
        d="M16 142C36 138 84 138 104 142"
        stroke="#E9A21B"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Roots */}
      <path
        d="M60 144C56 152 48 156 42 158M60 144C64 152 72 156 78 158M60 144V162"
        stroke="#E9A21B"
        strokeOpacity={0.35 + clamped * 0.55}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Golden Seed */}
      <ellipse cx="60" cy="142" rx="6" ry="4" fill="#E9A21B" />

      {/* Main Stem growing upward */}
      <path
        d="M60 140C60 112 58 84 60 36"
        stroke="#FBF3E4"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset={100 - stemLength * 100}
      />

      {/* Lower Left Leaf */}
      <g
        style={{
          transformOrigin: '60px 106px',
          transform: `scale(${leftLeaf})`,
          opacity: leftLeaf,
          transition: 'transform 250ms ease-out, opacity 250ms ease-out',
        }}
      >
        <path
          d="M60 106C42 104 28 92 26 78C42 78 56 88 60 106Z"
          fill="#2F5D3A"
          stroke="#FBF3E4"
          strokeWidth="1.5"
        />
      </g>

      {/* Lower Right Leaf */}
      <g
        style={{
          transformOrigin: '60px 92px',
          transform: `scale(${rightLeaf})`,
          opacity: rightLeaf,
          transition: 'transform 250ms ease-out, opacity 250ms ease-out',
        }}
      >
        <path
          d="M60 92C78 90 92 78 94 64C78 64 64 74 60 92Z"
          fill="#2F5D3A"
          stroke="#FBF3E4"
          strokeWidth="1.5"
        />
      </g>

      {/* Upper Leaves */}
      <g
        style={{
          transformOrigin: '60px 62px',
          transform: `scale(${topLeaves})`,
          opacity: topLeaves,
          transition: 'transform 250ms ease-out, opacity 250ms ease-out',
        }}
      >
        <path
          d="M60 64C44 60 36 48 38 36C50 40 58 50 60 64Z"
          fill="#3D754B"
          stroke="#FBF3E4"
          strokeWidth="1.4"
        />
        <path
          d="M60 56C76 52 84 40 82 28C70 32 62 42 60 56Z"
          fill="#3D754B"
          stroke="#FBF3E4"
          strokeWidth="1.4"
        />
      </g>

      {/* Ripe Spice Pods / Harvest Bloom */}
      <g
        style={{
          transformOrigin: '60px 36px',
          transform: `scale(${pods})`,
          opacity: pods,
          transition: 'transform 250ms ease-out, opacity 250ms ease-out',
        }}
      >
        <circle cx="60" cy="28" r="7" fill="#E9A21B" />
        <circle cx="48" cy="40" r="4.5" fill="#B3261E" />
        <circle cx="72" cy="38" r="4.5" fill="#B3261E" />
      </g>
    </svg>
  );
}
