import React, { useState } from 'react';

export type BrandSurfaceTone = 'dark' | 'light' | 'gold' | 'verbena';

export const ESSENORA_HERO_IMAGE =
  '/assets/aistudio/bb0cb10f-20b5-4f90-b3e1-e323316abdf7_585626b2.png';
export const ESSENORA_SKIN_IMAGE = '/assets/aistudio/skin_products.png';
export const ESSENORA_PERFUME_IMAGE = '/assets/aistudio/perfume_product.png';

export const EssenoraPetalCrest: React.FC<{
  tone?: BrandSurfaceTone;
  size?: number;
  className?: string;
}> = ({ tone = 'gold', size = 44, className = '' }) => {
  const fillMap: Record<BrandSurfaceTone, string> = {
    dark: '#141210',
    light: '#FAF7F2',
    gold: '#A67C52',
    verbena: '#4A5D4E',
  };
  const color = fillMap[tone];

  return (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 64 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ESSÉNORA Three-Petal Botanical Emblem"
    >
      {/* Center Leaf */}
      <path d="M32 39C32 25 27 14 32 4C37 14 32 25 32 39Z" fill={color} />
      {/* Left Petal */}
      <path d="M31 39C23 28 13 21 5 20C14 15 24 22 31 39Z" fill={color} fillOpacity="0.92" />
      {/* Right Petal */}
      <path d="M33 39C41 28 51 21 59 20C50 15 40 22 33 39Z" fill={color} fillOpacity="0.92" />
    </svg>
  );
};

export const EssenoraCampaignPhoto: React.FC<{
  variant?: 'hero' | 'skin' | 'perfume';
  alt?: string;
  className?: string;
  objectPosition?: string;
}> = ({
  variant = 'hero',
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
}) => {
  const [failed, setFailed] = useState(false);

  const srcMap = {
    hero: ESSENORA_HERO_IMAGE,
    skin: ESSENORA_SKIN_IMAGE,
    perfume: ESSENORA_PERFUME_IMAGE,
  };

  const altMap = {
    hero: 'ESSÉNORA Eau de Parfum N°01, Radiance Repair Serum, and Restoring Cream on sunlit travertine stone',
    skin: 'ESSÉNORA Skin Collection — Radiance Serum, Restorative Moisturizer, and Hydrating Serum with botanical orange blossom',
    perfume: 'ESSÉNORA Parfums Eau de Parfum sculpted frosted flacon with molten gold cap on travertine stone',
  };

  if (failed) {
    return (
      <div className="w-full h-full min-h-[240px] bg-gradient-to-br from-[#F0EAE1] via-[#E5D8C5] to-[#CBB9A0] flex flex-col items-center justify-center p-6 text-center">
        <EssenoraPetalCrest tone="gold" size={48} />
        <div className="mt-3 font-serif text-xl tracking-[0.22em] text-[#141210]">ESSÉNORA</div>
        <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[#6D655C]">
          Beauty, Beyond the Senses.
        </div>
      </div>
    );
  }

  return (
    <img
      src={srcMap[variant]}
      alt={alt || altMap[variant]}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
};

export const EssenoraWordmark: React.FC<{
  tone?: BrandSurfaceTone;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showOrigin?: boolean;
  showCrest?: boolean;
  className?: string;
}> = ({ tone = 'dark', size = 'md', showOrigin = false, showCrest = false, className = '' }) => {
  const colorMap: Record<BrandSurfaceTone, string> = {
    dark: 'text-[#141210]',
    light: 'text-[#FAF7F2]',
    gold: 'text-[#C49E6C]',
    verbena: 'text-[#4A5D4E]',
  };
  const sizeMap = {
    sm: 'text-xl tracking-[0.22em]',
    md: 'text-3xl tracking-[0.24em]',
    lg: 'text-5xl tracking-[0.22em]',
    xl: 'text-6xl md:text-7xl tracking-[0.20em]',
  };
  return (
    <div className={`inline-flex flex-col items-center select-none ${colorMap[tone]} ${className}`}>
      {showCrest && <EssenoraPetalCrest tone={tone === 'light' ? 'gold' : tone} size={42} className="mb-2" />}
      <span className={`font-serif font-medium uppercase leading-none ${sizeMap[size]}`}>
        ESSÉNORA
      </span>
      {showOrigin && (
        <span className="mt-2.5 text-[10px] font-sans uppercase tracking-[0.34em] opacity-75">
          ESSENCE · SKIN · FRAGRANCE
        </span>
      )}
    </div>
  );
};

export const EssenoraMonogram: React.FC<{
  tone?: BrandSurfaceTone;
  size?: number;
  className?: string;
}> = ({ tone = 'dark', size = 84, className = '' }) => {
  const strokeMap: Record<BrandSurfaceTone, string> = {
    dark: '#141210',
    light: '#FAF7F2',
    gold: '#C49E6C',
    verbena: '#4A5D4E',
  };
  const stroke = strokeMap[tone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ESSÉNORA Monogram Seal"
    >
      <circle cx="60" cy="60" r="56" stroke={stroke} strokeWidth="1.1" />
      <circle cx="60" cy="60" r="50.5" stroke={stroke} strokeWidth="0.6" strokeDasharray="1.5 2.5" />
      {/* Architectural E & N Interlock */}
      <path
        d="M37 37H63M37 37V83M37 60H57M37 83H63"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="square"
      />
      <path
        d="M58 83V37L83 83V37"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Acute Accent & Botanical Stem */}
      <path d="M47 28L55 22" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M60 100C60 95 63.5 92 67 92C67 96 63.5 100 60 100ZM60 100C60 95 56.5 92 53 92C53 96 56.5 100 60 100Z"
        stroke={stroke}
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
};

export const MonogramBlueprintSVG: React.FC<{
  showGrid: boolean;
  showCircles: boolean;
  showMetrics: boolean;
}> = ({ showGrid, showCircles, showMetrics }) => {
  return (
    <svg
      viewBox="0 0 560 340"
      className="w-full h-auto bg-[#FAF7F2] border border-[#E8E0D5]"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Architectural Sub-grid */}
      {showGrid && (
        <g stroke="#E8E0D5" strokeWidth="0.8">
          {Array.from({ length: 28 }).map((_, i) => (
            <line key={`vx-${i}`} x1={i * 20} y1={0} x2={i * 20} y2={340} />
          ))}
          {Array.from({ length: 17 }).map((_, i) => (
            <line key={`hy-${i}`} x1={0} y1={i * 20} x2={560} y2={i * 20} />
          ))}
        </g>
      )}

      {/* Golden Ratio Tangent Circles */}
      {showCircles && (
        <g stroke="#A67C52" strokeWidth="0.9" strokeDasharray="3 3" fill="none" opacity="0.75">
          <circle cx="170" cy="170" r="120" />
          <circle cx="170" cy="170" r="96" />
          <circle cx="170" cy="170" r="74" />
          <circle cx="170" cy="170" r="46" />
          <line x1="20" y1="170" x2="320" y2="170" />
          <line x1="170" y1="20" x2="170" y2="320" />
          <line x1="70" y1="70" x2="270" y2="270" />
          <line x1="270" y1="70" x2="70" y2="270" />
          {/* Wordmark construction guides */}
          <rect x="340" y="96" width="190" height="148" />
          <line x1="340" y1="170" x2="530" y2="170" />
          <line x1="340" y1="133" x2="530" y2="133" />
          <line x1="340" y1="207" x2="530" y2="207" />
        </g>
      )}

      {/* Monogram Main Geometry */}
      <g transform="translate(170, 170)">
        <circle cx="0" cy="0" r="96" stroke="#141210" strokeWidth="2" fill="none" />
        <circle cx="0" cy="0" r="86" stroke="#141210" strokeWidth="0.8" strokeDasharray="2 3" fill="none" />
        {/* E */}
        <path
          d="M-40 -40H5M-40 -40V40M-40 0H-5M-40 40H5"
          stroke="#141210"
          strokeWidth="3.2"
          strokeLinecap="square"
          fill="none"
        />
        {/* N */}
        <path
          d="M-3 40V-40L40 40V-40"
          stroke="#141210"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
        />
        {/* Accent */}
        <path d="M-22 -56L-8 -66" stroke="#A67C52" strokeWidth="2.6" strokeLinecap="round" />
        {/* Botanical Leaf Pair */}
        <path
          d="M0 70C0 61 7 56 14 56C14 63 7 70 0 70ZM0 70C0 61 -7 56 -14 56C-14 63 -7 70 0 70Z"
          stroke="#4A5D4E"
          strokeWidth="1.5"
          fill="none"
        />
      </g>

      {/* Wordmark Detail Inspection (É) */}
      <g transform="translate(362, 114)">
        <text
          x="0"
          y="78"
          fill="#141210"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="88"
          fontWeight="500"
          letterSpacing="4"
        >
          É·N
        </text>
        <text
          x="2"
          y="112"
          fill="#70685F"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          letterSpacing="1.5"
        >
          ACCENT ANGLE: 32° · STEM 6:1
        </text>
      </g>

      {/* Dimension Callouts */}
      {showMetrics && (
        <g fill="#4A5D4E" stroke="#4A5D4E" fontFamily="IBM Plex Mono, monospace" fontSize="10">
          {/* Height bracket */}
          <line x1="48" y1="74" x2="48" y2="266" strokeWidth="0.9" />
          <line x1="43" y1="74" x2="53" y2="74" strokeWidth="0.9" />
          <line x1="43" y1="266" x2="53" y2="266" strokeWidth="0.9" />
          <text x="16" y="174" stroke="none">8x</text>

          {/* Golden ratio callout */}
          <line x1="74" y1="306" x2="266" y2="306" strokeWidth="0.9" />
          <line x1="74" y1="301" x2="74" y2="311" strokeWidth="0.9" />
          <line x1="266" y1="301" x2="266" y2="311" strokeWidth="0.9" />
          <text x="142" y="324" stroke="none">φ = 1.618</text>

          {/* Clearspace corner box */}
          <rect x="340" y="96" width="20" height="20" fill="#A67C52" fillOpacity="0.15" stroke="#A67C52" strokeWidth="0.8" />
          <text x="366" y="110" stroke="none" fill="#A67C52">1x CLEAR SPACE</text>
        </g>
      )}
    </svg>
  );
};

export const PerfumeBottleSVG: React.FC<{
  variant?: 'amber' | 'oud';
  labelTitle?: string;
  labelSubtitle?: string;
  volume?: string;
  batch?: string;
  className?: string;
}> = ({
  variant = 'amber',
  labelTitle = 'EAU DE PARFUM N°01',
  labelSubtitle = 'FINE FRAGRANCE',
  volume = '50 ML · 1.7 FL. OZ',
  batch = 'GR-26-014',
  className = 'w-56 h-auto',
}) => {
  const isOud = variant === 'oud';
  const liquidTop = isOud ? '#583135' : '#DFB98F';
  const liquidMid = isOud ? '#3A1E21' : '#C38F5E';
  const liquidBottom = isOud ? '#221113' : '#966539';
  const glassStroke = isOud ? '#4D3B38' : '#C5B8A8';

  return (
    <svg viewBox="0 0 260 360" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`capGrad-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C5B3A" />
          <stop offset="28%" stopColor="#D7B58C" />
          <stop offset="55%" stopColor="#A67C52" />
          <stop offset="85%" stopColor="#6D4E2F" />
          <stop offset="100%" stopColor="#9A7248" />
        </linearGradient>
        <linearGradient id={`liqGrad-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={liquidTop} stopOpacity="0.92" />
          <stop offset="55%" stopColor={liquidMid} stopOpacity="0.95" />
          <stop offset="100%" stopColor={liquidBottom} stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id="glassReflect" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Soft Cast Shadow */}
      <ellipse cx="130" cy="336" rx="74" ry="11" fill="#141210" fillOpacity="0.14" />

      {/* Weighted Brushed Bronze Cap */}
      <rect x="92" y="26" width="76" height="62" rx="3" fill={`url(#capGrad-${variant})`} />
      <rect x="92" y="26" width="76" height="6" rx="2" fill="#E3C7A4" fillOpacity="0.45" />
      <line x1="92" y1="84" x2="168" y2="84" stroke="#4D351E" strokeWidth="1" />
      {/* Cap Monogram Engraving */}
      <circle cx="130" cy="56" r="12" stroke="#FAF7F2" strokeOpacity="0.45" strokeWidth="0.8" />
      <text
        x="130"
        y="60"
        textAnchor="middle"
        fill="#FAF7F2"
        fillOpacity="0.6"
        fontFamily="Cormorant Garamond, serif"
        fontSize="10"
        letterSpacing="1"
      >
        EN
      </text>

      {/* Atomizer Collar */}
      <rect x="108" y="88" width="44" height="14" fill="#B79268" />
      <rect x="112" y="90" width="8" height="10" fill="#E9CFAF" fillOpacity="0.4" />

      {/* Outer Heavy Flint Glass Silhouette */}
      <rect
        x="48"
        y="102"
        width="164"
        height="226"
        rx="14"
        fill={isOud ? '#2A1D1E' : '#F4EFE8'}
        fillOpacity={isOud ? 0.85 : 0.72}
        stroke={glassStroke}
        strokeWidth="1.5"
      />

      {/* Inner Thick Glass Base */}
      <rect
        x="56"
        y="114"
        width="148"
        height="186"
        rx="8"
        fill={`url(#liqGrad-${variant})`}
      />

      {/* Architectural Glass Flutes */}
      {[68, 84, 100, 160, 176, 192].map((x) => (
        <line
          key={x}
          x1={x}
          y1="108"
          x2={x}
          y2="322"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
      ))}

      {/* Inner Dip Tube */}
      <line x1="130" y1="102" x2="130" y2="296" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1.8" />

      {/* Specular Glass Highlight */}
      <rect x="52" y="106" width="156" height="218" rx="11" fill="url(#glassReflect)" />

      {/* Heavy Crystal Punt Base */}
      <path
        d="M52 300H208V316C208 322 202 326 194 326H66C58 326 52 322 52 316V300Z"
        fill="#FFFFFF"
        fillOpacity="0.24"
      />

      {/* Cotton Paper Debossed Label */}
      <rect
        x="72"
        y="148"
        width="116"
        height="130"
        rx="2"
        fill="#FAF7F2"
        stroke="#D8CFC2"
        strokeWidth="0.9"
      />
      <rect
        x="77"
        y="153"
        width="106"
        height="120"
        fill="none"
        stroke="#A67C52"
        strokeOpacity="0.45"
        strokeWidth="0.6"
      />

      {/* Label Typography */}
      <text
        x="130"
        y="174"
        textAnchor="middle"
        fill="#141210"
        fontFamily="Cormorant Garamond, serif"
        fontSize="12.5"
        fontWeight="600"
        letterSpacing="3"
      >
        ESSÉNORA
      </text>
      <line x1="102" y1="184" x2="158" y2="184" stroke="#A67C52" strokeWidth="0.7" />
      <text
        x="130"
        y="209"
        textAnchor="middle"
        fill="#141210"
        fontFamily="Cormorant Garamond, serif"
        fontSize="15"
        fontWeight="600"
        letterSpacing="1"
      >
        {labelTitle}
      </text>
      <text
        x="130"
        y="224"
        textAnchor="middle"
        fill="#6D655C"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="6.5"
        letterSpacing="1.8"
      >
        {labelSubtitle}
      </text>
      <text
        x="130"
        y="252"
        textAnchor="middle"
        fill="#141210"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="6.5"
        letterSpacing="0.8"
      >
        {volume}
      </text>
      <text
        x="130"
        y="264"
        textAnchor="middle"
        fill="#A67C52"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="5.5"
        letterSpacing="1.2"
      >
        PARIS · {batch}
      </text>
    </svg>
  );
};

export const SkincareVesselSVG: React.FC<{
  type: 'dropper' | 'jar' | 'lotion' | 'coffret';
  name?: string;
  subtitle?: string;
  volume?: string;
  className?: string;
}> = ({
  type,
  name = 'RADIANCE SERUM',
  subtitle = 'VITAMIN C + PEPTIDES',
  volume = '30 ML',
  className = 'w-44 h-auto',
}) => {
  if (type === 'dropper') {
    return (
      <svg viewBox="0 0 220 320" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="110" cy="298" rx="52" ry="8" fill="#141210" fillOpacity="0.14" />
        {/* Pipette Bulb */}
        <path d="M96 34C96 24 124 24 124 34V64H96V34Z" fill="#1C1917" />
        {/* Brushed Collar */}
        <rect x="88" y="64" width="44" height="22" rx="2" fill="#A67C52" />
        <rect x="92" y="66" width="10" height="18" fill="#E3C7A4" fillOpacity="0.4" />
        {/* Smoked Olive Glass Shoulder */}
        <path
          d="M88 86H132L158 114V282C158 288 153 292 146 292H74C67 292 62 288 62 282V114L88 86Z"
          fill="#3E4E41"
          stroke="#2E3B30"
          strokeWidth="1.4"
        />
        <path d="M68 118V278" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="4" strokeLinecap="round" />
        {/* Cotton Label */}
        <rect x="64" y="138" width="92" height="122" fill="#FAF7F2" stroke="#D8CFC2" strokeWidth="0.8" />
        <text x="110" y="160" textAnchor="middle" fill="#141210" fontFamily="Cormorant Garamond, serif" fontSize="10.5" fontWeight="600" letterSpacing="2.4">
          ESSÉNORA
        </text>
        <line x1="88" y1="168" x2="132" y2="168" stroke="#4A5D4E" strokeWidth="0.7" />
        <text x="110" y="190" textAnchor="middle" fill="#141210" fontFamily="Cormorant Garamond, serif" fontSize="11" fontWeight="600">
          {name}
        </text>
        <text x="110" y="205" textAnchor="middle" fill="#6D655C" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="6" letterSpacing="1.4">
          {subtitle}
        </text>
        <text x="110" y="242" textAnchor="middle" fill="#4A5D4E" fontFamily="IBM Plex Mono, monospace" fontSize="6.5">
          {volume} · GRASSE
        </text>
      </svg>
    );
  }

  if (type === 'jar') {
    return (
      <svg viewBox="0 0 240 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="120" cy="214" rx="74" ry="10" fill="#141210" fillOpacity="0.14" />
        {/* Sculpted Walnut & Bronze Lid */}
        <rect x="52" y="54" width="136" height="36" rx="5" fill="#4A3528" />
        <rect x="52" y="84" width="136" height="6" fill="#A67C52" />
        <rect x="58" y="58" width="24" height="24" fill="#FFFFFF" fillOpacity="0.08" />
        {/* Heavy Frosted Alabaster Jar */}
        <rect x="48" y="90" width="144" height="118" rx="12" fill="#F2EDE4" stroke="#D5CCC0" strokeWidth="1.4" />
        <rect x="56" y="96" width="128" height="104" rx="8" fill="#FAF7F2" fillOpacity="0.85" />
        {/* Minimalist Wrap Label */}
        <rect x="64" y="116" width="112" height="72" fill="#FAF7F2" stroke="#D8CFC2" strokeWidth="0.8" />
        <text x="120" y="136" textAnchor="middle" fill="#141210" fontFamily="Cormorant Garamond, serif" fontSize="11" fontWeight="600" letterSpacing="2.5">
          ESSÉNORA
        </text>
        <text x="120" y="156" textAnchor="middle" fill="#141210" fontFamily="Cormorant Garamond, serif" fontSize="11.5" fontWeight="600">
          {name}
        </text>
        <text x="120" y="170" textAnchor="middle" fill="#6D655C" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="6" letterSpacing="1.2">
          {subtitle}
        </text>
        <text x="120" y="182" textAnchor="middle" fill="#A67C52" fontFamily="IBM Plex Mono, monospace" fontSize="6">
          {volume} · REFILLABLE
        </text>
      </svg>
    );
  }

  if (type === 'coffret') {
    return (
      <svg viewBox="0 0 260 260" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="130" cy="232" rx="90" ry="11" fill="#141210" fillOpacity="0.16" />
        {/* Rigid Obsidian Box */}
        <rect x="34" y="42" width="192" height="180" rx="4" fill="#141210" />
        <rect x="44" y="52" width="172" height="160" rx="2" stroke="#A67C52" strokeOpacity="0.6" strokeWidth="0.9" />
        <text x="130" y="96" textAnchor="middle" fill="#C49E6C" fontFamily="Cormorant Garamond, serif" fontSize="16" fontWeight="500" letterSpacing="4">
          ESSÉNORA
        </text>
        <line x1="90" y1="108" x2="170" y2="108" stroke="#C49E6C" strokeWidth="0.7" />
        <text x="130" y="132" textAnchor="middle" fill="#FAF7F2" fontFamily="Cormorant Garamond, serif" fontSize="13" fontStyle="italic">
          Studio Discovery Set
        </text>
        {/* 5 miniature vial silhouettes */}
        {[82, 106, 130, 154, 178].map((vx) => (
          <g key={vx}>
            <rect x={vx - 5} y="152" width="10" height="36" rx="2" fill="#C49E6C" fillOpacity="0.22" stroke="#C49E6C" strokeWidth="0.7" />
            <rect x={vx - 3} y="146" width="6" height="6" fill="#C49E6C" />
          </g>
        ))}
        <text x="130" y="204" textAnchor="middle" fill="#C49E6C" fontFamily="IBM Plex Mono, monospace" fontSize="6.5" letterSpacing="1.5">
          5 × 5 ML VIALS
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 330" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="308" rx="54" ry="8" fill="#141210" fillOpacity="0.13" />
      <rect x="92" y="26" width="36" height="36" rx="2" fill="#141210" />
      <rect x="86" y="62" width="48" height="12" fill="#A67C52" />
      <rect x="58" y="74" width="104" height="226" rx="12" fill="#EDE6DA" stroke="#CFC5B7" strokeWidth="1.3" />
      <rect x="66" y="84" width="88" height="206" rx="8" fill="#FAF7F2" fillOpacity="0.7" />
      <rect x="64" y="128" width="92" height="130" fill="#FAF7F2" stroke="#D8CFC2" strokeWidth="0.8" />
      <text x="110" y="152" textAnchor="middle" fill="#141210" fontFamily="Cormorant Garamond, serif" fontSize="11" fontWeight="600" letterSpacing="2.4">
        ESSÉNORA
      </text>
      <line x1="88" y1="160" x2="132" y2="160" stroke="#A67C52" strokeWidth="0.7" />
      <text x="110" y="182" textAnchor="middle" fill="#141210" fontFamily="Cormorant Garamond, serif" fontSize="11.5" fontWeight="600">
        {name}
      </text>
      <text x="110" y="198" textAnchor="middle" fill="#6D655C" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="6" letterSpacing="1.3">
        {subtitle}
      </text>
      <text x="110" y="242" textAnchor="middle" fill="#A67C52" fontFamily="IBM Plex Mono, monospace" fontSize="6.5">
        {volume}
      </text>
    </svg>
  );
};

export const BoxDielineSVG: React.FC = () => (
  <svg viewBox="0 0 640 340" className="w-full h-auto bg-[#FAF7F2] border border-[#E8E0D5]" xmlns="http://www.w3.org/2000/svg">
    {/* Technical Grid */}
    <g stroke="#EDE6DC" strokeWidth="0.7">
      {Array.from({ length: 32 }).map((_, i) => (
        <line key={`dx-${i}`} x1={i * 20} y1={0} x2={i * 20} y2={340} />
      ))}
      {Array.from({ length: 17 }).map((_, i) => (
        <line key={`dy-${i}`} x1={0} y1={i * 20} x2={640} y2={i * 20} />
      ))}
    </g>

    {/* Dieline Body Panels (Front, Side, Back, Side, Glue Flap) */}
    <g transform="translate(60, 75)">
      {/* Top Dust & Tuck Flaps */}
      <path d="M120 0L132 -36H228L240 0" stroke="#141210" strokeWidth="1.3" fill="#F0EAE1" fillOpacity="0.6" />
      <path d="M240 0L248 -28H332L340 0" stroke="#141210" strokeWidth="1.3" fill="#F0EAE1" fillOpacity="0.6" />
      <path d="M20 0L28 -28H112L120 0" stroke="#141210" strokeWidth="1.3" fill="#F0EAE1" fillOpacity="0.6" />

      {/* Glue Flap */}
      <path d="M0 10L20 0V180L0 170V10Z" stroke="#141210" strokeWidth="1.3" fill="#E8E0D5" />

      {/* Left Side */}
      <rect x="20" y="0" width="100" height="180" stroke="#4A5D4E" strokeWidth="1.1" strokeDasharray="5 3" fill="#FAF7F2" />
      {/* Front Face (Hot Foil Stamp Zone) */}
      <rect x="120" y="0" width="120" height="180" stroke="#4A5D4E" strokeWidth="1.1" strokeDasharray="5 3" fill="#FAF7F2" />
      {/* Right Side */}
      <rect x="240" y="0" width="100" height="180" stroke="#4A5D4E" strokeWidth="1.1" strokeDasharray="5 3" fill="#FAF7F2" />
      {/* Back Face */}
      <rect x="340" y="0" width="120" height="180" stroke="#4A5D4E" strokeWidth="1.1" strokeDasharray="5 3" fill="#FAF7F2" />

      {/* Bottom Closure Flaps */}
      <path d="M120 180L132 216H228L240 180" stroke="#141210" strokeWidth="1.3" fill="#F0EAE1" fillOpacity="0.6" />
      <path d="M340 180L352 216H448L460 180" stroke="#141210" strokeWidth="1.3" fill="#F0EAE1" fillOpacity="0.6" />

      {/* Outer Cut Contour */}
      <rect x="20" y="0" width="440" height="180" stroke="#141210" strokeWidth="1.4" fill="none" />

      {/* Gold Foil Emboss Artwork on Front Panel */}
      <rect x="134" y="16" width="92" height="148" stroke="#A67C52" strokeWidth="1" fill="#A67C52" fillOpacity="0.06" />
      <text x="180" y="54" textAnchor="middle" fill="#A67C52" fontFamily="Cormorant Garamond, serif" fontSize="11" letterSpacing="2.5">
        ESSÉNORA
      </text>
      <text x="180" y="96" textAnchor="middle" fill="#141210" fontFamily="Cormorant Garamond, serif" fontSize="10.5" fontWeight="600">
        EAU DE PARFUM N°01
      </text>
      <text x="180" y="148" textAnchor="middle" fill="#A67C52" fontFamily="IBM Plex Mono, monospace" fontSize="7">
        FOIL #872C
      </text>

      {/* INCI & Barcode on Back Panel */}
      <text x="400" y="34" textAnchor="middle" fill="#141210" fontFamily="IBM Plex Mono, monospace" fontSize="7" letterSpacing="1">
        INGREDIENTS (INCI)
      </text>
      <line x1="358" y1="44" x2="442" y2="44" stroke="#D6CCC0" strokeWidth="0.7" />
      <line x1="358" y1="54" x2="438" y2="54" stroke="#D6CCC0" strokeWidth="0.7" />
      <line x1="358" y1="64" x2="424" y2="64" stroke="#D6CCC0" strokeWidth="0.7" />
      {/* Barcode */}
      <g transform="translate(366, 128)">
        {[0, 4, 7, 12, 15, 20, 24, 27, 33, 38, 41, 46, 50, 56, 60, 64].map((bx, idx) => (
          <rect key={bx} x={bx} y={0} width={idx % 3 === 0 ? 2.4 : 1.2} height={22} fill="#141210" />
        ))}
      </g>

      {/* Dimensions */}
      <text x="180" y="238" textAnchor="middle" fill="#4A5D4E" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        FRONT: 74mm × 142mm
      </text>
      <text x="70" y="238" textAnchor="middle" fill="#4A5D4E" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        SIDE: 62mm
      </text>
      <text x="400" y="238" textAnchor="middle" fill="#4A5D4E" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        FSC 350GSM COTTON
      </text>
    </g>

    {/* Legend */}
    <g transform="translate(60, 24)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
      <line x1="0" y1="0" x2="22" y2="0" stroke="#141210" strokeWidth="1.5" />
      <text x="28" y="3" fill="#141210">CUT LINE</text>
      <line x1="110" y1="0" x2="132" y2="0" stroke="#4A5D4E" strokeWidth="1.2" strokeDasharray="4 2" />
      <text x="138" y="3" fill="#4A5D4E">CREASE / FOLD</text>
      <rect x="240" y="-5" width="12" height="10" fill="#A67C52" fillOpacity="0.2" stroke="#A67C52" />
      <text x="258" y="3" fill="#A67C52">HOT FOIL &amp; DEBOSS</text>
    </g>
  </svg>
);

export const BOTANICAL_ICON_SET: { name: string; code: string; path: string }[] = [
  { name: 'Centifolia Rose', code: 'IC-01', path: 'M12 20V12M12 12C9 12 7 9.5 7 6.5C7 4.5 9 3 12 3C15 3 17 4.5 17 6.5C17 9.5 15 12 12 12ZM12 16C15 16 17.5 14.5 18.5 13M12 17.5C9 17.5 6.5 16 5.5 14.5' },
  { name: 'Calabrian Bergamot', code: 'IC-02', path: 'M12 5C8 5 5 8.2 5 12.2C5 16.5 8 19.5 12 19.5C16 19.5 19 16.5 19 12.2C19 8.2 16 5 12 5ZM12 5C12 3 13.5 2 15.5 2M12 5C10.5 3.5 9 3 7.5 3.5' },
  { name: 'Cold Distillation', code: 'IC-03', path: 'M12 3C12 3 7 9.5 7 13.5C7 16.5 9.2 19 12 19C14.8 19 17 16.5 17 13.5C17 9.5 12 3 12 3ZM10 14.5C10 15.8 10.9 16.8 12 16.8' },
  { name: 'Glass Flacon', code: 'IC-04', path: 'M9 3H15V6H9V3ZM10 6V8L7 10.5V20H17V10.5L14 8V6M9.5 13.5H14.5' },
  { name: 'Calibrated Pipette', code: 'IC-05', path: 'M14.5 4.5L19.5 9.5L17.5 11.5L12.5 6.5L14.5 4.5ZM13 7L5.5 14.5L4 20L9.5 18.5L17 11' },
  { name: 'Refillable Vessel', code: 'IC-06', path: 'M6 10A6.5 6.5 0 0 1 17.5 7.5M18 14A6.5 6.5 0 0 1 6.5 16.5M17.5 4.5V8H14M6.5 19.5V16H10' },
  { name: 'Dawn Harvest', code: 'IC-07', path: 'M3 16H21M6 16A6 6 0 0 1 18 16M12 4V7M6.3 7.3L8.2 9.2M17.7 7.3L15.8 9.2' },
  { name: 'Nocturnal Ritual', code: 'IC-08', path: 'M18.5 14.5A7 7 0 0 1 9.5 5.5A7.5 7.5 0 1 0 18.5 14.5Z' },
  { name: 'Sandalwood Heart', code: 'IC-09', path: 'M4 17C6.5 13 9 11 12 11C15 11 17.5 13 20 17M6 13.5C8 10.5 10 9 12 9C14 9 16 10.5 18 13.5M12 4V7' },
  { name: 'Atomizer Mist', code: 'IC-10', path: 'M6 12H10V19H6V12ZM7 9H9V12H7V9ZM13 7L17 5M14 10.5H19M13 14L17 16' },
  { name: 'FSC Cotton Paper', code: 'IC-11', path: 'M6 4H14L18 8V20H6V4ZM14 4V8H18M9 12H15M9 15.5H13' },
  { name: 'Botanical Seal', code: 'IC-12', path: 'M12 3L14.2 5.2L17.3 4.7L18 7.8L20.5 9.6L19.4 12.6L20.5 15.6L18 17.4L17.3 20.5L14.2 20L12 22.2L9.8 20L6.7 20.5L6 17.4L3.5 15.6L4.6 12.6L3.5 9.6L6 7.8L6.7 4.7L9.8 5.2L12 3Z' },
  { name: 'Phyto-Cellular', code: 'IC-13', path: 'M12 4L18.5 7.8V15.4L12 19.2L5.5 15.4V7.8L12 4ZM12 8.5L15 10.2V13.8L12 15.5L9 13.8V10.2L12 8.5Z' },
  { name: 'Batch Precision', code: 'IC-14', path: 'M4 7H20M4 12H20M4 17H14M8 4V20' },
  { name: 'Pure Hydrosol', code: 'IC-15', path: 'M4 14C6 12.5 8 12.5 10 14C12 15.5 14 15.5 16 14C17.5 12.8 18.8 12.8 20 13.5M4 9.5C6 8 8 8 10 9.5C12 11 14 11 16 9.5C17.5 8.3 18.8 8.3 20 9' },
  { name: 'Grasse Origin', code: 'IC-16', path: 'M12 20C12 20 17.5 14.5 17.5 9.8A5.5 5.5 0 1 0 6.5 9.8C6.5 14.5 12 20 12 20ZM12 11.5A2 2 0 1 0 12 7.5A2 2 0 0 0 12 11.5Z' },
];

export const GuillochePatternSVG: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => {
  const bg = inverted ? '#141210' : '#FAF7F2';
  const stroke = inverted ? '#C49E6C' : '#A67C52';
  const subStroke = inverted ? '#4A5D4E' : '#D8CFC2';

  return (
    <svg viewBox="0 0 360 180" className="w-full h-auto border border-[#E8E0D5]" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="180" fill={bg} />
      <defs>
        <pattern id={`guilloche-${inverted ? 'inv' : 'reg'}`} width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="28" stroke={subStroke} strokeWidth="0.6" fill="none" />
          <circle cx="0" cy="0" r="28" stroke={subStroke} strokeWidth="0.6" fill="none" />
          <circle cx="60" cy="0" r="28" stroke={subStroke} strokeWidth="0.6" fill="none" />
          <circle cx="0" cy="60" r="28" stroke={subStroke} strokeWidth="0.6" fill="none" />
          <circle cx="60" cy="60" r="28" stroke={subStroke} strokeWidth="0.6" fill="none" />
          <path
            d="M30 8C34 18 42 26 52 30C42 34 34 42 30 52C26 42 18 34 8 30C18 26 26 18 30 8Z"
            stroke={stroke}
            strokeWidth="0.85"
            fill="none"
          />
          <circle cx="30" cy="30" r="3" stroke={stroke} strokeWidth="0.8" fill="none" />
        </pattern>
      </defs>
      <rect width="360" height="180" fill={`url(#guilloche-${inverted ? 'inv' : 'reg'})`} />
    </svg>
  );
};
