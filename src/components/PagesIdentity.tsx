import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import {
  BOTANICAL_ICON_SET,
  BrandSurfaceTone,
  EssenoraCampaignPhoto,
  EssenoraMonogram,
  EssenoraPetalCrest,
  EssenoraWordmark,
  GuillochePatternSVG,
  MonogramBlueprintSVG,
} from './BrandVisuals';
import { BRAND_COLORS } from '../data/brandData';

interface IdentityPageProps {
  pageId: number;
  onNavigate?: (id: number) => void;
}

export const PagesIdentity: React.FC<IdentityPageProps> = ({ pageId, onNavigate }) => {
  switch (pageId) {
    case 1:
      return <Page01Cover onNavigate={onNavigate} />;
    case 2:
      return <Page02Overview />;
    case 3:
      return <Page03Strategy />;
    case 4:
      return <Page04Personas />;
    case 5:
      return <Page05Competitors />;
    case 6:
      return <Page06LogoVariations />;
    case 7:
      return <Page07LogoConstruction />;
    case 8:
      return <Page08Typography />;
    case 9:
      return <Page09ColorPalette />;
    case 10:
      return <Page10BrandElements />;
    default:
      return null;
  }
};

/* ── PAGE 01: ESSÉNORA COVER PAGE ─────────────────────────────────────────── */
const Page01Cover: React.FC<{ onNavigate?: (id: number) => void }> = ({ onNavigate }) => {
  const [edition, setEdition] = useState<'obsidian' | 'alabaster'>('obsidian');
  const isDark = edition === 'obsidian';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs font-mono text-[#6D655C] tabular-nums">
          FOLIO 01 / 20 · EDITION 2026
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#EDE6DC] rounded-md">
          <button
            onClick={() => setEdition('obsidian')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              isDark ? 'bg-[#141210] text-[#FAF7F2]' : 'text-[#575049] hover:text-[#141210]'
            }`}
          >
            Collector Obsidian
          </button>
          <button
            onClick={() => setEdition('alabaster')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              !isDark ? 'bg-[#FAF7F2] text-[#141210] shadow-sm' : 'text-[#575049] hover:text-[#141210]'
            }`}
          >
            Archival Alabaster
          </button>
        </div>
      </div>

      <div
        className={`relative overflow-hidden border transition-colors duration-200 ${
          isDark
            ? 'bg-[#141210] text-[#FAF7F2] border-[#2A2521]'
            : 'bg-[#FAF7F2] text-[#141210] border-[#D8CFC2]'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[540px]">
          {/* Left Typographic Plate */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-current/10">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono tracking-[0.22em] uppercase opacity-70">
                Essence · Skin · Fragrance
              </span>
              <EssenoraPetalCrest tone={isDark ? 'gold' : 'gold'} size={36} />
            </div>

            <div className="my-10 space-y-5">
              <div className="text-xs font-sans uppercase tracking-[0.3em] text-[#A67C52]">
                Brand Identity Monograph
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl font-medium tracking-[0.14em] uppercase leading-[1.02]">
                ESSÉNORA
              </h1>
              <div className="font-serif italic text-2xl opacity-90">
                Beauty, Beyond the Senses.
              </div>
              <p className="max-w-md text-sm leading-relaxed opacity-80">
                The Art of Skin &amp; Scent. A complete luxury brand monograph spanning Eau de Parfum
                N°01, Radiance Repair Serum, and Restoring Cream on sunlit travertine.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-current/15">
              <div className="text-[11px] font-mono opacity-65 tabular-nums">
                20 PLATES · EDITION 2026
              </div>
              {onNavigate && (
                <button
                  onClick={() => onNavigate(2)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                    isDark
                      ? 'bg-[#C49E6C] text-[#141210] hover:bg-[#D5B282]'
                      : 'bg-[#141210] text-[#FAF7F2] hover:bg-[#2C2723]'
                  }`}
                >
                  Begin Monograph
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Signature Campaign Key Visual */}
          <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-full overflow-hidden bg-[#E8E0D5]">
            <EssenoraCampaignPhoto
              className="w-full h-full object-cover"
              objectPosition="center center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141210]/80 via-[#141210]/25 to-transparent p-6 flex items-end justify-between text-[#FAF7F2]">
              <div>
                <div className="text-[11px] font-mono text-[#C49E6C] uppercase tracking-widest">
                  Fig. 01 · Hero Collection Key Visual
                </div>
                <div className="font-serif italic text-base mt-0.5">
                  Eau de Parfum N°01, Radiance Repair Serum &amp; Restoring Cream
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 02: PROJECT OVERVIEW & OBJECTIVES ───────────────────────────────── */
const Page02Overview: React.FC = () => {
  const [activePhase, setActivePhase] = useState<number>(0);

  const phases = [
    {
      weeks: 'Weeks 01–02',
      name: 'Audit & Strategy',
      deliverable: 'Category White-Space Matrix & Personas',
      outputs: ['Competitive Visual Teardown (4 Houses)', '3 Core Ritual Archetypes', 'Brand Essence Pyramid'],
    },
    {
      weeks: 'Weeks 03–05',
      name: 'Identity Architecture',
      deliverable: 'Logo System, Typography & Botanical Codes',
      outputs: ['Bespoke É·N Monogram Grid', '3-Font Typographic Hierarchy', '16-Icon Monoline Suite'],
    },
    {
      weeks: 'Weeks 06–08',
      name: 'Structural Packaging',
      deliverable: 'Fluted Glass CAD & Cotton Paper Dielines',
      outputs: ['50 ml Signature Flacon & Gold Cap', 'Refillable Skincare Jar Vessel', 'FSC 350gsm Foil Carton'],
    },
    {
      weeks: 'Weeks 09–12',
      name: 'Campaign & Digital',
      deliverable: 'Print Spreads, Social Suite, Web & AI Film',
      outputs: ['Silence in Gold Global Campaign', 'Interactive Flagship Storefront', '30s Promotional AI Film'],
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E8E0D5] p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#A67C52]">
              Project Mandate · Paris / Grasse
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141210]">
              Bridging Fine Fragrance and Clinical Botanical Purity
            </h2>
            <p className="text-sm sm:text-base text-[#575049] leading-relaxed">
              ESSÉNORA enters the luxury beauty landscape to resolve a clear market tension: heritage
              perfume houses often rely on ornate excess, while modern clean skincare feels sterile.
              Our objective was to architect a quiet, sculptural brand world grounded in refillable
              architectural vessels and traceable Grasse botanicals.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-[#E8E0D5]">
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#141210] tabular-nums">
                20 Plates
              </div>
              <div className="text-xs text-[#6D655C] mt-1">Comprehensive Monograph</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#141210] tabular-nums">
                6 SKUs
              </div>
              <div className="text-xs text-[#6D655C] mt-1">Fragrance &amp; Skin Lineup</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#141210] tabular-nums">
                100%
              </div>
              <div className="text-xs text-[#6D655C] mt-1">Refillable Glass Vessels</div>
            </div>
          </div>
        </div>

        {/* Visual Brief Sample: 4 Tactile Mood Pillars */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {[
            { title: 'Sculptural Glass', spec: 'Fluted Flint Crystal', bg: '#E8E0D5', ink: '#141210' },
            { title: 'Warm Paper Craft', spec: '350gsm Cotton Uncoated', bg: '#FAF7F2', ink: '#141210' },
            { title: 'Brushed Bronze', spec: 'Anodized Alloy #872C', bg: '#141210', ink: '#C49E6C' },
            { title: 'Grasse Botanicals', spec: 'Cold-Pressed Absolutes', bg: '#4A5D4E', ink: '#FAF7F2' },
          ].map((pillar, i) => (
            <div
              key={pillar.title}
              style={{ backgroundColor: pillar.bg, color: pillar.ink }}
              className="p-5 border border-[#D8CFC2] flex flex-col justify-between min-h-[135px]"
            >
              <span className="text-[11px] font-mono opacity-70 tabular-nums">0{i + 1}</span>
              <div>
                <div className="font-serif text-xl font-medium">{pillar.title}</div>
                <div className="text-[11px] opacity-80 mt-1">{pillar.spec}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 12-Week Roadmap */}
      <div className="bg-white border border-[#E8E0D5] p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#141210]">
              12-Week Design &amp; Production Roadmap
            </h3>
            <p className="text-xs text-[#6D655C] mt-1">
              Select a phase bar below to inspect deliverables and creative outputs.
            </p>
          </div>
          <span className="text-xs font-mono text-[#A67C52] tabular-nums">
            {phases[activePhase].weeks}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6">
          {phases.map((p, idx) => (
            <button
              key={p.name}
              onClick={() => setActivePhase(idx)}
              className={`text-left p-4 border transition-colors ${
                activePhase === idx
                  ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                  : 'bg-[#FAF7F2] text-[#141210] border-[#E8E0D5] hover:border-[#A67C52]'
              }`}
            >
              <div className="text-[11px] font-mono opacity-70 tabular-nums">{p.weeks}</div>
              <div className="font-serif text-lg font-medium mt-1">{p.name}</div>
              <div className="mt-3 h-1 w-full bg-current/15">
                <div
                  className={`h-full ${activePhase === idx ? 'bg-[#C49E6C]' : 'bg-[#A67C52]'}`}
                  style={{ width: `${(idx + 1) * 25}%` }}
                />
              </div>
            </button>
          ))}
        </div>

        <div className="bg-[#FAF7F2] border border-[#E8E0D5] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#6D655C]">
              Key Milestone Deliverable
            </div>
            <div className="font-serif text-xl font-medium text-[#141210] mt-1">
              {phases[activePhase].deliverable}
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#141210]">
            {phases[activePhase].outputs.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#4A5D4E]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 03: BRAND STRATEGY & POSITIONING ────────────────────────────────── */
const Page03Strategy: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<number>(0);

  const pyramid = [
    {
      tier: '01 · Brand Essence',
      title: 'Luminous Quietude',
      detail: 'Presence without volume. Fragrance and skin formulations engineered as intimate architecture.',
    },
    {
      tier: '02 · Emotional Benefit',
      title: 'Unrushed Self-Possession',
      detail: 'Transforms daily morning and evening care into deliberate sensory stillness.',
    },
    {
      tier: '03 · Functional Proof',
      title: '32% Perfume Concentration + Cold-Pressed Actives',
      detail: 'Single-origin Grasse harvests paired with dermatologist-validated cellular peptides.',
    },
    {
      tier: '04 · Sensory Codes',
      title: 'Travertine, Fluted Flint, Brushed Bronze',
      detail: 'Tactile permanence across weighted glass, cotton stock, and warm mineral neutrals.',
    },
  ];

  const competitorsPlot = [
    { name: 'ESSÉNORA', x: 76, y: 80, highlight: true },
    { name: 'Byredo', x: 78, y: 55, highlight: false },
    { name: 'Aesop', x: 64, y: 34, highlight: false },
    { name: 'Diptyque', x: 28, y: 66, highlight: false },
    { name: 'Le Labo', x: 54, y: 24, highlight: false },
    { name: 'La Mer', x: 24, y: 84, highlight: false },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Perceptual Positioning Matrix */}
        <div className="lg:col-span-7 bg-white border border-[#E8E0D5] p-6 sm:p-8 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-serif text-2xl font-medium text-[#141210]">
              Competitive Positioning Matrix
            </h3>
            <p className="text-xs text-[#6D655C] mt-1">
              ESSÉNORA occupies the high-prestige architectural minimalism quadrant.
            </p>
          </div>

          <svg viewBox="0 0 460 320" className="w-full h-auto bg-[#FAF7F2] border border-[#E8E0D5]">
            {/* Quadrant Subtle Shading for Top-Right White Space */}
            <rect x="230" y="20" width="210" height="140" fill="#A67C52" fillOpacity="0.07" />
            <text x="335" y="38" textAnchor="middle" fill="#A67C52" fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="1">
              TARGET WHITE SPACE
            </text>

            {/* Axes */}
            <line x1="230" y1="20" x2="230" y2="300" stroke="#C8BEB0" strokeWidth="1" />
            <line x1="20" y1="160" x2="440" y2="160" stroke="#C8BEB0" strokeWidth="1" />

            {/* Axis Labels */}
            <text x="230" y="14" textAnchor="middle" fill="#141210" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fontWeight="600">
              HAUTE COUTURE PRESTIGE
            </text>
            <text x="230" y="314" textAnchor="middle" fill="#6D655C" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9">
              BOTANICAL APOTHECARY
            </text>
            <text x="24" y="152" textAnchor="start" fill="#6D655C" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9">
              HERITAGE ORNATE
            </text>
            <text x="436" y="152" textAnchor="end" fill="#141210" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fontWeight="600">
              ARCHITECTURAL MINIMAL
            </text>

            {/* Plotted Houses */}
            {competitorsPlot.map((c) => {
              const cx = 20 + (c.x / 100) * 420;
              const cy = 300 - (c.y / 100) * 280;
              return (
                <g key={c.name}>
                  {c.highlight && (
                    <circle cx={cx} cy={cy} r="18" fill="#A67C52" fillOpacity="0.18" stroke="#A67C52" strokeWidth="0.9" />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={c.highlight ? 6.5 : 4.5}
                    fill={c.highlight ? '#141210' : '#7A7167'}
                  />
                  <text
                    x={cx}
                    y={cy - (c.highlight ? 24 : 10)}
                    textAnchor="middle"
                    fill={c.highlight ? '#141210' : '#575049'}
                    fontFamily={c.highlight ? 'Cormorant Garamond, serif' : 'Plus Jakarta Sans, sans-serif'}
                    fontSize={c.highlight ? '13' : '10'}
                    fontWeight={c.highlight ? '700' : '500'}
                    letterSpacing={c.highlight ? '1.5' : '0'}
                  >
                    {c.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Brand Essence Pyramid */}
        <div className="lg:col-span-5 bg-white border border-[#E8E0D5] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#141210]">
              Brand Architecture Pyramid
            </h3>
            <p className="text-xs text-[#6D655C] mt-1 mb-5">
              Click any structural tier to inspect strategic alignment.
            </p>

            <div className="space-y-2.5">
              {pyramid.map((item, idx) => (
                <button
                  key={item.tier}
                  onClick={() => setSelectedTier(idx)}
                  className={`w-full text-left p-4 border transition-colors ${
                    selectedTier === idx
                      ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                      : 'bg-[#FAF7F2] text-[#141210] border-[#E8E0D5] hover:border-[#A67C52]'
                  }`}
                >
                  <div className="text-[11px] font-mono opacity-70">{item.tier}</div>
                  <div className="font-serif text-xl font-medium mt-0.5">{item.title}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-[#E8E0D5]">
            <div className="text-xs font-mono uppercase tracking-wider text-[#A67C52]">
              Strategic Rationale
            </div>
            <p className="text-sm text-[#141210] mt-1.5 leading-relaxed">
              {pyramid[selectedTier].detail}
            </p>
          </div>
        </div>
      </div>

      {/* Verbal Copywriting Specimens */}
      <div className="bg-[#141210] text-[#FAF7F2] p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#C49E6C]">
            Verbal Identity · Editorial Sample
          </div>
          <blockquote className="font-serif italic text-2xl sm:text-3xl leading-snug mt-3">
            “Not a fragrance that enters the room before you—but one that lingers in the memory of
            linen and warm stone.”
          </blockquote>
        </div>
        <div className="grid grid-cols-2 gap-4 text-xs border-t md:border-t-0 md:border-l border-white/15 pt-6 md:pt-0 md:pl-8">
          <div>
            <div className="font-mono text-[#C49E6C] uppercase mb-2">ESSÉNORA Lexicon</div>
            <ul className="space-y-1.5 opacity-85">
              <li>Macerated · Distilled</li>
              <li>Unrushed · Luminous</li>
              <li>Architectural · Tactile</li>
              <li>Botanical Reserve</li>
            </ul>
          </div>
          <div>
            <div className="font-mono text-white/50 uppercase mb-2">Avoided Clichés</div>
            <ul className="space-y-1.5 opacity-55 line-through">
              <li>Anti-aging miracle</li>
              <li>Beast-mode projection</li>
              <li>Clean beauty revolution</li>
              <li>Instant glow boost</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 04: TARGET AUDIENCE & PERSONAS ──────────────────────────────────── */
const Page04Personas: React.FC = () => {
  const personas = [
    {
      name: 'Camille Laurent',
      age: 32,
      role: 'Creative Director · Paris',
      spend: '€950 / yr',
      quote: '“I buy bottles that look quiet on travertine and smell like skin warmed by cedar.”',
      ritualMorning: 'Hydrating Serum + 2 drops Radiance Serum',
      ritualEvening: 'Eau de Parfum N°01 on pulse points & silk scarf',
      values: [
        { label: 'Olfactory Longevity', pct: 94 },
        { label: 'Packaging Permanence', pct: 90 },
        { label: 'Ingredient Traceability', pct: 82 },
      ],
      accent: '#A67C52',
      hair: '#2B1F1A',
    },
    {
      name: 'Julian Vance',
      age: 38,
      role: 'Architectural Principal · Milan',
      spend: '€780 / yr',
      quote: '“I want one disciplined shelf of refillable glass—zero plastic, zero loud logos.”',
      ritualMorning: 'Restorative Moisturizer after cold rinse + Amber Night N°02',
      ritualEvening: 'Radiance Serum nighttime recovery layer',
      values: [
        { label: 'Refillable Sustainability', pct: 92 },
        { label: 'Genderless Scent Profile', pct: 88 },
        { label: 'Minimalist Form Factor', pct: 96 },
      ],
      accent: '#4A5D4E',
      hair: '#1C1917',
    },
    {
      name: 'Sora Takahashi',
      age: 27,
      role: 'Contemporary Art Curator · Tokyo',
      spend: '€1,120 / yr',
      quote: '“My skincare and perfume share the same calm mood—botanical efficacy without clutter.”',
      ritualMorning: 'Hydrating Serum + Restorative Moisturizer',
      ritualEvening: 'Discovery Set layering: Eau de Parfum N°01 over Sandalwood',
      values: [
        { label: 'Clinical Botanicals', pct: 95 },
        { label: 'Sensory Ritual', pct: 91 },
        { label: 'Artisanal Heritage', pct: 85 },
      ],
      accent: '#3E272B',
      hair: '#141210',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {personas.map((p, idx) => (
        <article key={p.name} className="bg-white border border-[#E8E0D5] p-6 flex flex-col justify-between">
          <div>
            {/* Editorial Line-Art Portrait Plate */}
            <div className="bg-[#F0EAE1] border border-[#E8E0D5] p-5 mb-5 flex items-center justify-between">
              <svg viewBox="0 0 96 96" className="w-20 h-20 shrink-0" fill="none">
                <rect width="96" height="96" fill="#FAF7F2" />
                <circle cx="48" cy="38" r="18" stroke={p.hair} strokeWidth="1.5" fill="#EDE4D8" />
                <path
                  d={
                    idx === 0
                      ? 'M26 42C26 24 36 16 48 16C60 16 70 24 70 42C70 50 66 56 66 56H30C30 56 26 50 26 42Z'
                      : idx === 1
                      ? 'M30 35C30 22 38 17 48 17C58 17 66 22 66 35C62 28 54 26 48 26C42 26 34 28 30 35Z'
                      : 'M28 48C28 24 36 16 48 16C60 16 68 24 68 48V62H28V48Z'
                  }
                  stroke={p.hair}
                  strokeWidth="1.4"
                  fill={p.hair}
                  fillOpacity="0.12"
                />
                <path d="M22 88C22 72 34 64 48 64C62 64 74 72 74 88" stroke={p.accent} strokeWidth="1.6" />
              </svg>
              <div className="text-right">
                <div className="text-[11px] font-mono text-[#6D655C] tabular-nums">
                  ARCHETYPE 0{idx + 1}
                </div>
                <div className="font-serif text-xl font-semibold text-[#141210] mt-1">
                  {p.spend}
                </div>
                <div className="text-[11px] text-[#6D655C]">Annual Category Spend</div>
              </div>
            </div>

            <div className="text-xs text-[#6D655C]">
              Age {p.age} · {p.role}
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#141210] mt-1">{p.name}</h3>

            <p className="mt-3 font-serif italic text-base text-[#3F3A35] leading-snug">
              {p.quote}
            </p>

            {/* Ritual Touchpoints */}
            <div className="mt-5 pt-4 border-t border-[#E8E0D5] space-y-2.5 text-xs">
              <div>
                <span className="font-mono uppercase text-[#A67C52]">AM Ritual · </span>
                <span className="text-[#141210]">{p.ritualMorning}</span>
              </div>
              <div>
                <span className="font-mono uppercase text-[#4A5D4E]">PM Ritual · </span>
                <span className="text-[#141210]">{p.ritualEvening}</span>
              </div>
            </div>
          </div>

          {/* Psychographic Weight Bars */}
          <div className="mt-6 pt-4 border-t border-[#E8E0D5] space-y-3">
            {p.values.map((v) => (
              <div key={v.label}>
                <div className="flex justify-between text-[11px] text-[#575049] mb-1">
                  <span>{v.label}</span>
                  <span className="font-mono tabular-nums">{v.pct}%</span>
                </div>
                <div className="h-1.5 bg-[#F0EAE1]">
                  <div
                    className="h-full"
                    style={{ width: `${v.pct}%`, backgroundColor: p.accent }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
};

/* ── PAGE 05: COMPETITOR RESEARCH ─────────────────────────────────────────── */
const Page05Competitors: React.FC = () => {
  const houses = [
    {
      name: 'Aesop',
      origin: 'Melbourne · 1987',
      palette: ['#2E2118', '#F2EDE2', '#9A6324'],
      typeStyle: 'Swiss Sans + Classical Serif',
      price: '€95–€175',
      bottleShape: 'amber-apothecary',
      gap: 'Clinical apothecary strength, but lacks couture fragrance prestige.',
    },
    {
      name: 'Byredo',
      origin: 'Stockholm · 2006',
      palette: ['#0E0E0E', '#FFFFFF', '#D4D4D8'],
      typeStyle: 'Bold Grotesque All-Caps',
      price: '€165–€260',
      bottleShape: 'dome-cap',
      gap: 'Strong urban minimalism, minimal botanical skincare authority.',
    },
    {
      name: 'Diptyque',
      origin: 'Paris · 1961',
      palette: ['#18181B', '#FAF8F5', '#C2A878'],
      typeStyle: 'Calligraphic Oval Serif',
      price: '€130–€230',
      bottleShape: 'oval-medallion',
      gap: 'Rich heritage storytelling, visually dense ornamental labels.',
    },
    {
      name: 'La Mer',
      origin: 'New York · 1965',
      palette: ['#0F3D2E', '#F8F6F0', '#B69D6B'],
      typeStyle: 'Traditional Luxury Serif',
      price: '€195–€490',
      bottleShape: 'heavy-jar',
      gap: 'High-ticket skincare efficacy, lacks modern architectural restraint.',
    },
    {
      name: 'ESSÉNORA',
      origin: 'Paris & Grasse · 2026',
      palette: ['#141210', '#FAF7F2', '#A67C52', '#4A5D4E'],
      typeStyle: 'Cormorant Garamond + Plus Jakarta',
      price: '€95–€275',
      bottleShape: 'fluted-architectural',
      gap: 'Unites 32% extrait parfumerie with refillable cellular skincare.',
      featured: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {houses.map((h) => (
          <div
            key={h.name}
            className={`p-5 border flex flex-col justify-between ${
              h.featured
                ? 'bg-[#141210] text-[#FAF7F2] border-[#A67C52]'
                : 'bg-white text-[#141210] border-[#E8E0D5]'
            }`}
          >
            <div>
              <div className="text-[11px] font-mono opacity-65">{h.origin}</div>
              <h3 className="font-serif text-2xl font-medium mt-1">{h.name}</h3>

              {/* Miniature Bottle Silhouette Study */}
              <div
                className={`my-5 h-28 flex items-center justify-center border ${
                  h.featured ? 'bg-[#1F1B18] border-white/10' : 'bg-[#FAF7F2] border-[#E8E0D5]'
                }`}
              >
                <svg viewBox="0 0 80 90" className="h-20 w-auto" fill="none">
                  {h.bottleShape === 'amber-apothecary' && (
                    <>
                      <rect x="32" y="10" width="16" height="12" fill="#141210" />
                      <path d="M26 26H54L58 34V78H22V34L26 26Z" fill="#78350F" fillOpacity="0.85" />
                      <rect x="25" y="42" width="30" height="28" fill="#FAF7F2" />
                    </>
                  )}
                  {h.bottleShape === 'dome-cap' && (
                    <>
                      <path d="M28 24C28 12 52 12 52 24V34H28V24Z" fill="#141210" />
                      <rect x="20" y="34" width="40" height="44" rx="10" fill="#E4E4E7" stroke="#A1A1AA" />
                      <rect x="27" y="44" width="26" height="24" fill="#FFFFFF" />
                    </>
                  )}
                  {h.bottleShape === 'oval-medallion' && (
                    <>
                      <ellipse cx="40" cy="18" rx="9" ry="11" fill="#141210" />
                      <ellipse cx="40" cy="54" rx="22" ry="26" fill="#F5F0E6" stroke="#A1A1AA" />
                      <ellipse cx="40" cy="54" rx="13" ry="17" fill="#FFFFFF" stroke="#141210" strokeWidth="0.8" />
                    </>
                  )}
                  {h.bottleShape === 'heavy-jar' && (
                    <>
                      <rect x="20" y="24" width="40" height="14" rx="2" fill="#B69D6B" />
                      <rect x="18" y="38" width="44" height="38" rx="4" fill="#F8F6F0" stroke="#0F3D2E" />
                    </>
                  )}
                  {h.bottleShape === 'fluted-architectural' && (
                    <>
                      <rect x="30" y="12" width="20" height="16" fill="#C49E6C" />
                      <rect x="20" y="28" width="40" height="50" rx="4" fill="#C89D7C" fillOpacity="0.88" stroke="#C49E6C" />
                      <rect x="27" y="40" width="26" height="28" fill="#FAF7F2" />
                    </>
                  )}
                </svg>
              </div>

              {/* Actual Brand Color Swatch Bar */}
              <div className="flex h-5 border border-current/15 mb-4">
                {h.palette.map((hex) => (
                  <div key={hex} className="flex-1" style={{ backgroundColor: hex }} title={hex} />
                ))}
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="opacity-60 block">Typography</span>
                  <span className="font-medium">{h.typeStyle}</span>
                </div>
                <div>
                  <span className="opacity-60 block">Price Tier</span>
                  <span className="font-mono tabular-nums">{h.price}</span>
                </div>
              </div>
            </div>

            <p className="mt-5 pt-4 border-t border-current/15 text-xs leading-relaxed opacity-85">
              {h.gap}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── PAGE 06: LOGO DESIGN & VARIATIONS ────────────────────────────────────── */
const Page06LogoVariations: React.FC = () => {
  const [surface, setSurface] = useState<'alabaster' | 'obsidian' | 'travertine' | 'verbena'>('alabaster');

  const surfaceStyles: Record<
    typeof surface,
    { bg: string; tone: BrandSurfaceTone; border: string; label: string }
  > = {
    alabaster: { bg: '#FAF7F2', tone: 'dark', border: '#E8E0D5', label: 'Alabaster #FAF7F2' },
    obsidian: { bg: '#141210', tone: 'gold', border: '#2D2722', label: 'Obsidian #141210' },
    travertine: { bg: '#E8E0D5', tone: 'dark', border: '#CFC5B7', label: 'Travertine #E8E0D5' },
    verbena: { bg: '#4A5D4E', tone: 'light', border: '#3A4A3D', label: 'Verbena #4A5D4E' },
  };

  const active = surfaceStyles[surface];

  return (
    <div className="space-y-6">
      {/* Interactive Surface Preview Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E8E0D5] p-4">
        <span className="text-xs font-mono uppercase tracking-wider text-[#6D655C]">
          Test Surface Contrast
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(surfaceStyles) as (keyof typeof surfaceStyles)[]).map((key) => (
            <button
              key={key}
              onClick={() => setSurface(key)}
              className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                surface === key
                  ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                  : 'bg-[#FAF7F2] text-[#141210] border-[#E8E0D5] hover:border-[#A67C52]'
              }`}
            >
              {surfaceStyles[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Primary Variations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          style={{ backgroundColor: active.bg, borderColor: active.border }}
          className="border p-10 flex flex-col items-center justify-center min-h-[220px] transition-colors"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest opacity-55 mb-6" style={{ color: active.tone === 'dark' ? '#141210' : '#FAF7F2' }}>
            01 · Primary Horizontal Wordmark
          </span>
          <EssenoraWordmark tone={active.tone} size="lg" />
        </div>

        <div
          style={{ backgroundColor: active.bg, borderColor: active.border }}
          className="border p-10 flex flex-col items-center justify-center min-h-[220px] transition-colors"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest opacity-55 mb-6" style={{ color: active.tone === 'dark' ? '#141210' : '#FAF7F2' }}>
            02 · Botanical Crest &amp; Brand Lockup
          </span>
          <EssenoraWordmark tone={active.tone} size="md" showCrest showOrigin />
        </div>

        <div
          style={{ backgroundColor: active.bg, borderColor: active.border }}
          className="border p-10 flex flex-col items-center justify-center min-h-[220px] transition-colors"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest opacity-55 mb-4" style={{ color: active.tone === 'dark' ? '#141210' : '#FAF7F2' }}>
            03 · Interlocking Botanical Monogram
          </span>
          <EssenoraMonogram tone={active.tone} size={96} />
        </div>

        {/* Scale & Responsive Test */}
        <div className="bg-white border border-[#E8E0D5] p-8 flex flex-col justify-between">
          <div className="text-xs font-mono uppercase tracking-wider text-[#6D655C]">
            04 · Minimum Size &amp; Responsive Reduction
          </div>
          <div className="space-y-5 my-4">
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3">
              <EssenoraWordmark tone="dark" size="sm" />
              <span className="text-xs font-mono text-[#6D655C] tabular-nums">Min Print: 24 mm</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3">
              <div className="flex items-center gap-3">
                <EssenoraMonogram tone="dark" size={32} />
                <span className="text-xs text-[#575049]">Social Avatar / Wax Seal</span>
              </div>
              <span className="text-xs font-mono text-[#6D655C] tabular-nums">32 × 32 px</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-[#141210] flex items-center justify-center text-[#C49E6C] font-serif text-xs">
                  É
                </div>
                <span className="text-xs text-[#575049]">Browser Favicon Fallback</span>
              </div>
              <span className="text-xs font-mono text-[#6D655C] tabular-nums">16 × 16 px</span>
            </div>
          </div>
        </div>
      </div>

      {/* Incorrect Usage Plates */}
      <div className="bg-white border border-[#E8E0D5] p-6">
        <div className="text-xs font-mono uppercase tracking-wider text-[#6D655C] mb-4">
          Prohibited Alterations
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { title: 'Do Not Stretch', style: 'scale-x-125 scale-y-75 opacity-60' },
            { title: 'Do Not Add Drop Shadow', style: 'drop-shadow-[0_4px_4px_rgba(0,0,0,0.65)]' },
            { title: 'Do Not Tilt or Rotate', style: '-rotate-12 opacity-70' },
            { title: 'Do Not Low Contrast', style: 'text-[#E5DED3]' },
          ].map((m) => (
            <div key={m.title} className="bg-[#FAF7F2] border border-[#E8E0D5] p-4 text-center">
              <div className="h-16 flex items-center justify-center overflow-hidden">
                <span className={`font-serif text-lg tracking-[0.2em] ${m.style}`}>ESSÉNORA</span>
              </div>
              <div className="mt-2 text-[11px] font-medium text-[#8C2D2D]">{m.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 07: LOGO CONSTRUCTION & MONOGRAM ────────────────────────────────── */
const Page07LogoConstruction: React.FC = () => {
  const [showGrid, setShowGrid] = useState(true);
  const [showCircles, setShowCircles] = useState(true);
  const [showMetrics, setShowMetrics] = useState(true);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E8E0D5] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#141210]">
              Golden Ratio Blueprint (φ = 1.618)
            </h3>
            <p className="text-xs text-[#6D655C] mt-1">
              Toggle architectural CAD layers to inspect tangent construction and clear-space rules.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Modular Grid', active: showGrid, toggle: () => setShowGrid(!showGrid) },
              { label: 'Golden Circles', active: showCircles, toggle: () => setShowCircles(!showCircles) },
              { label: 'Metric Callouts', active: showMetrics, toggle: () => setShowMetrics(!showMetrics) },
            ].map((ctrl) => (
              <button
                key={ctrl.label}
                onClick={ctrl.toggle}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  ctrl.active
                    ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                    : 'bg-[#FAF7F2] text-[#141210] border-[#E8E0D5]'
                }`}
              >
                {ctrl.label}
              </button>
            ))}
          </div>
        </div>

        <MonogramBlueprintSVG
          showGrid={showGrid}
          showCircles={showCircles}
          showMetrics={showMetrics}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-[#E8E0D5] text-xs">
          <div>
            <div className="font-mono text-[#A67C52] uppercase">01 · Interlocking Geometry</div>
            <p className="text-[#575049] mt-1 leading-relaxed">
              The shared vertical spine between E and N establishes a 1:1.618 internal void ratio,
              echoing fluted glass column proportions.
            </p>
          </div>
          <div>
            <div className="font-mono text-[#A67C52] uppercase">02 · 32° Acute Diacritic</div>
            <p className="text-[#575049] mt-1 leading-relaxed">
              The É accent stroke angles precisely at 32° with rounded terminal caps to soften the
              architectural right angles.
            </p>
          </div>
          <div>
            <div className="font-mono text-[#A67C52] uppercase">03 · 1x Clear-Space Rule</div>
            <p className="text-[#575049] mt-1 leading-relaxed">
              Minimum exclusion zone equals 1× the cap-height of the E on all four sides across
              packaging and digital layouts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 08: TYPOGRAPHY SYSTEM ───────────────────────────────────────────── */
const Page08Typography: React.FC = () => {
  const [sampleText, setSampleText] = useState('Beauty, Beyond the Senses.');
  const [previewSize, setPreviewSize] = useState<'display' | 'heading' | 'editorial'>('display');

  const sizeClass =
    previewSize === 'display'
      ? 'text-4xl sm:text-6xl'
      : previewSize === 'heading'
      ? 'text-2xl sm:text-3xl'
      : 'text-xl sm:text-2xl italic';

  return (
    <div className="space-y-6">
      {/* Interactive Specimen Tester */}
      <div className="bg-white border border-[#E8E0D5] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#A67C52]">
              Interactive Type Specimen · Cormorant Garamond
            </span>
          </div>
          <div className="flex items-center gap-1 bg-[#F0EAE1] p-1 rounded">
            {(['display', 'heading', 'editorial'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setPreviewSize(mode)}
                className={`px-3 py-1 text-xs font-medium capitalize rounded transition-colors ${
                  previewSize === mode ? 'bg-[#141210] text-[#FAF7F2]' : 'text-[#575049]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          value={sampleText}
          onChange={(e) => setSampleText(e.target.value)}
          aria-label="Live typography preview input"
          className="w-full px-4 py-2.5 text-xs font-mono bg-[#FAF7F2] border border-[#D8CFC2] text-[#141210] mb-6 focus:outline-none focus:border-[#A67C52]"
          placeholder="Type any fragrance or campaign headline..."
        />

        <div className="py-8 border-y border-[#E8E0D5]">
          <div className={`font-serif text-[#141210] leading-tight transition-all ${sizeClass}`}>
            {sampleText || 'ESSÉNORA Paris'}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#575049]">
          <div className="font-serif text-lg tracking-wider text-[#141210]">
            A B C D E É F G H I J K L M N O P Q R S T U V W X Y Z
          </div>
          <div className="font-serif italic text-lg tracking-wider text-[#575049]">
            a b c d e é f g h i j k l m n o p q r s t u v w x y z · 0 1 2 3 4 5 6 7 8 9
          </div>
        </div>
      </div>

      {/* 3-Font Architecture Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E8E0D5] p-6">
          <div className="text-[11px] font-mono text-[#A67C52] uppercase">01 · Display &amp; Headlines</div>
          <div className="font-serif text-3xl font-medium text-[#141210] mt-2">Cormorant Garamond</div>
          <div className="text-xs text-[#6D655C] mt-1">Weights 400, 500, 600 &amp; Italic</div>
          <p className="font-serif text-lg text-[#141210] mt-5 pt-4 border-t border-[#E8E0D5] leading-snug">
            Used for wordmarks, bottle titles, editorial pull-quotes, and exhibition headlines with
            −0.01em to +0.20em bespoke tracking.
          </p>
        </div>

        <div className="bg-white border border-[#E8E0D5] p-6">
          <div className="text-[11px] font-mono text-[#4A5D4E] uppercase">02 · UI &amp; Body Prose</div>
          <div className="font-sans text-2xl font-semibold text-[#141210] mt-2">Plus Jakarta Sans</div>
          <div className="text-xs text-[#6D655C] mt-1">Weights 400, 500, 600</div>
          <p className="font-sans text-sm text-[#575049] mt-5 pt-4 border-t border-[#E8E0D5] leading-relaxed">
            Clean geometric readability for product descriptions, ritual guides, navigation labels,
            and e-commerce body copy at 14px–16px.
          </p>
        </div>

        <div className="bg-white border border-[#E8E0D5] p-6">
          <div className="text-[11px] font-mono text-[#6D655C] uppercase">03 · Batch &amp; INCI Data</div>
          <div className="font-mono text-2xl font-medium text-[#141210] mt-2">IBM Plex Mono</div>
          <div className="text-xs text-[#6D655C] mt-1">Weights 400, 500 · Tabular Numerals</div>
          <div className="font-mono text-xs text-[#141210] mt-5 pt-4 border-t border-[#E8E0D5] space-y-1.5 tabular-nums">
            <div>BATCH: GR-26-014</div>
            <div>VOLUME: 50 ML · 1.7 FL. OZ</div>
            <div>EXTRAIT: 32.0% CONCENTRATION</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 09: COLOUR PALETTE WITH HEX CODES ───────────────────────────────── */
const Page09ColorPalette: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="space-y-6">
      {/* 60-30-10 Allocation Strip */}
      <div className="bg-white border border-[#E8E0D5] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono uppercase tracking-wider text-[#6D655C]">
            60 · 30 · 10 Chromatic Discipline
          </span>
          <span className="text-xs text-[#575049]">Click any swatch card to copy HEX code</span>
        </div>
        <div className="h-7 flex border border-[#D8CFC2] overflow-hidden">
          <div className="bg-[#FAF7F2] flex items-center justify-center text-[10px] font-mono text-[#141210]" style={{ width: '60%' }}>
            60% ALABASTER
          </div>
          <div className="bg-[#E8E0D5] flex items-center justify-center text-[10px] font-mono text-[#141210]" style={{ width: '30%' }}>
            30% TRAVERTINE
          </div>
          <div className="bg-[#141210] flex items-center justify-center text-[10px] font-mono text-[#C49E6C]" style={{ width: '5%' }}>
            5%
          </div>
          <div className="bg-[#A67C52]" style={{ width: '3%' }} />
          <div className="bg-[#4A5D4E]" style={{ width: '2%' }} />
        </div>
      </div>

      {/* Interactive Swatch Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {BRAND_COLORS.map((swatch) => (
          <button
            key={swatch.hex}
            onClick={() => handleCopy(swatch.hex)}
            className="text-left bg-white border border-[#E8E0D5] hover:border-[#A67C52] transition-colors group"
          >
            <div
              className="h-32 p-5 flex flex-col justify-between border-b border-[#E8E0D5]"
              style={{ backgroundColor: swatch.hex, color: swatch.textDark ? '#141210' : '#FAF7F2' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono opacity-80 tabular-nums">{swatch.allocation}</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono opacity-80">
                  {copiedHex === swatch.hex ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" /> {swatch.hex}
                    </>
                  )}
                </span>
              </div>
              <div className="font-serif text-2xl font-medium">{swatch.name}</div>
            </div>

            <div className="p-4 space-y-1.5 text-xs">
              <div className="font-medium text-[#141210]">{swatch.role}</div>
              <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] font-mono text-[#6D655C] tabular-nums">
                <div>RGB: {swatch.rgb}</div>
                <div>CMYK: {swatch.cmyk}</div>
                <div className="col-span-2 text-[#A67C52]">PMS: {swatch.pantone}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Contrast Ratio Matrix */}
      <div className="bg-white border border-[#E8E0D5] p-6">
        <div className="text-xs font-mono uppercase tracking-wider text-[#6D655C] mb-4">
          WCAG AA/AAA Legibility Pairings
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="bg-[#FAF7F2] text-[#141210] border border-[#E8E0D5] p-4 flex justify-between items-center">
            <span className="font-serif text-base">Obsidian on Alabaster</span>
            <span className="font-mono tabular-nums text-[#4A5D4E]">17.6:1 AAA</span>
          </div>
          <div className="bg-[#141210] text-[#FAF7F2] p-4 flex justify-between items-center">
            <span className="font-serif text-base">Alabaster on Obsidian</span>
            <span className="font-mono tabular-nums text-[#C49E6C]">17.6:1 AAA</span>
          </div>
          <div className="bg-[#4A5D4E] text-[#FAF7F2] p-4 flex justify-between items-center">
            <span className="font-serif text-base">Alabaster on Verbena</span>
            <span className="font-mono tabular-nums">6.8:1 AA+</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 10: BRAND ELEMENTS & ICONOGRAPHY ────────────────────────────────── */
const Page10BrandElements: React.FC = () => {
  const [selectedIcon, setSelectedIcon] = useState(BOTANICAL_ICON_SET[0]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 16-Icon Botanical Grid */}
        <div className="lg:col-span-8 bg-white border border-[#E8E0D5] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-2xl font-medium text-[#141210]">
              1.25px Monoline Botanical Icon System
            </h3>
            <span className="text-xs font-mono text-[#6D655C] tabular-nums">24×24PX GRID</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {BOTANICAL_ICON_SET.map((ic) => {
              const active = selectedIcon.code === ic.code;
              return (
                <button
                  key={ic.code}
                  onClick={() => setSelectedIcon(ic)}
                  className={`p-4 border text-left transition-colors flex flex-col items-center text-center ${
                    active
                      ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                      : 'bg-[#FAF7F2] text-[#141210] border-[#E8E0D5] hover:border-[#A67C52]'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="w-7 h-7 mb-2.5" fill="none">
                    <path
                      d={ic.path}
                      stroke={active ? '#C49E6C' : '#141210'}
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="text-xs font-medium leading-tight">{ic.name}</div>
                  <div className="text-[10px] font-mono opacity-60 mt-1 tabular-nums">{ic.code}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Icon Inspector */}
        <div className="lg:col-span-4 bg-white border border-[#E8E0D5] p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A67C52]">
              Active Glyph Spec
            </div>
            <div className="my-6 bg-[#FAF7F2] border border-[#E8E0D5] p-8 flex items-center justify-center relative">
              <svg viewBox="0 0 24 24" className="w-28 h-28" fill="none">
                <rect x="0.5" y="0.5" width="23" height="23" stroke="#E8E0D5" strokeWidth="0.3" />
                <line x1="12" y1="0" x2="12" y2="24" stroke="#E8E0D5" strokeWidth="0.3" />
                <line x1="0" y1="12" x2="24" y2="12" stroke="#E8E0D5" strokeWidth="0.3" />
                <path
                  d={selectedIcon.path}
                  stroke="#141210"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h4 className="font-serif text-2xl font-medium text-[#141210]">{selectedIcon.name}</h4>
            <div className="mt-2 space-y-1 text-xs font-mono text-[#6D655C]">
              <div>ID: {selectedIcon.code}</div>
              <div>STROKE: 1.25PX ROUND CAP</div>
              <div>USAGE: CARTON BACK / WEB RITUALS</div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E8E0D5] text-xs text-[#575049]">
            Engineered for crisp foil stamping at 8 mm and sharp Retina UI rendering at 20 px.
          </div>
        </div>
      </div>

      {/* Guilloche Pattern Specimens */}
      <div className="bg-white border border-[#E8E0D5] p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#141210]">
              Botanical Guilloché Tissue &amp; Box Lining
            </h3>
            <p className="text-xs text-[#6D655C] mt-0.5">
              Seamless geometric repeat inspired by Grasse apothecary seals.
            </p>
          </div>
          <span className="text-xs font-mono text-[#A67C52]">SEAMLESS TILE · 60MM</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <GuillochePatternSVG />
            <div className="mt-2 text-xs text-[#6D655C]">Fig. 10a — Alabaster Inner Wrapping Tissue</div>
          </div>
          <div>
            <GuillochePatternSVG inverted />
            <div className="mt-2 text-xs text-[#6D655C]">Fig. 10b — Obsidian Collector Box Lining</div>
          </div>
        </div>
      </div>
    </div>
  );
};
