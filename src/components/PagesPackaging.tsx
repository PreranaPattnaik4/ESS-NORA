import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  BoxDielineSVG,
  EssenoraCampaignPhoto,
  EssenoraMonogram,
  PerfumeBottleSVG,
  SkincareVesselSVG,
} from './BrandVisuals';
import { PRODUCT_COLLECTION, ProductSKU } from '../data/brandData';

export const PagesPackaging: React.FC<{ pageId: number }> = ({ pageId }) => {
  switch (pageId) {
    case 11:
      return <Page11PerfumePackaging />;
    case 12:
      return <Page12SkincarePackaging />;
    case 13:
      return <Page13Collection />;
    case 14:
      return <Page14ArtDirection />;
    case 15:
      return <Page15Campaign />;
    default:
      return null;
  }
};

/* ── PAGE 11: PERFUME PACKAGING DESIGN ────────────────────────────────────── */
const Page11PerfumePackaging: React.FC = () => {
  const [viewMode, setViewMode] = useState<'flacon' | 'dieline' | 'box'>('flacon');
  const [edition, setEdition] = useState<'amber' | 'oud'>('amber');

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E8E0D5] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E8E0D5]">
          <div className="flex items-center gap-1 p-1 bg-[#F0EAE1] rounded">
            {[
              { id: 'flacon', label: 'Flacon Elevations' },
              { id: 'box', label: 'Rigid Box Mockup' },
              { id: 'dieline', label: 'CAD Structural Dieline' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setViewMode(tab.id as typeof viewMode)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === tab.id ? 'bg-[#141210] text-[#FAF7F2]' : 'text-[#575049] hover:text-[#141210]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {viewMode === 'flacon' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setEdition('amber')}
                className={`px-3 py-1.5 text-xs border whitespace-nowrap shrink-0 ${
                  edition === 'amber'
                    ? 'bg-[#A67C52] text-white border-[#A67C52]'
                    : 'bg-[#FAF7F2] text-[#141210] border-[#E8E0D5]'
                }`}
              >
                Eau de Parfum N°01
              </button>
              <button
                onClick={() => setEdition('oud')}
                className={`px-3 py-1.5 text-xs border whitespace-nowrap shrink-0 ${
                  edition === 'oud'
                    ? 'bg-[#3E272B] text-white border-[#3E272B]'
                    : 'bg-[#FAF7F2] text-[#141210] border-[#E8E0D5]'
                }`}
              >
                Amber Night N°02
              </button>
            </div>
          )}
        </div>

        {viewMode === 'flacon' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
            <div className="lg:col-span-6 bg-[#F0EAE1] border border-[#E8E0D5] overflow-hidden">
              {edition === 'amber' ? (
                <div className="aspect-[3/2] w-full">
                  <EssenoraCampaignPhoto
                    variant="perfume"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="p-8 flex items-center justify-center min-h-[340px]">
                  <PerfumeBottleSVG
                    variant="oud"
                    labelTitle="AMBER NIGHT N°02"
                    labelSubtitle="SMOKED RESERVE"
                    batch="GR-26-021"
                    className="w-52 h-auto"
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#A67C52]">
                  Architectural Vessel Specification
                </div>
                <h3 className="font-serif text-3xl font-medium text-[#141210] mt-1">
                  {edition === 'amber' ? 'ESSÉNORA Parfums — Eau de Parfum' : 'Amber Night N°02 — 50 ml'}
                </h3>
                <p className="text-sm text-[#575049] mt-2 leading-relaxed">
                  {edition === 'amber'
                    ? 'Organic pebble-sculpted frosted flint glass housing warm amber fragrance, crowned with an asymmetric molten brushed-gold sculptural cap and minimalist typography.'
                    : 'Custom-molded heavy smoked glass flacon featuring six vertical architectural flutes and a weighted CNC-machined bronze magnetic cap.'}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E8E0D5] text-xs">
                <div>
                  <dt className="font-mono text-[#6D655C]">SILHOUETTE</dt>
                  <dd className="font-medium text-[#141210] mt-1">Sculpted Frosted Pebble</dd>
                </div>
                <div>
                  <dt className="font-mono text-[#6D655C]">GLASS FINISH</dt>
                  <dd className="font-medium text-[#141210] mt-1 tabular-nums">Acid-Etched PCR Flint</dd>
                </div>
                <div>
                  <dt className="font-mono text-[#6D655C]">CAP CLOSURE</dt>
                  <dd className="font-medium text-[#141210] mt-1">Molten Brushed Gold Zamac</dd>
                </div>
                <div>
                  <dt className="font-mono text-[#6D655C]">PRINT SPEC</dt>
                  <dd className="font-medium text-[#141210] mt-1">Direct Ceramic Silkscreen</dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {viewMode === 'box' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
            <div className="lg:col-span-7 bg-[#E8E0D5] p-10 flex items-center justify-center min-h-[380px]">
              <div className="flex items-end gap-8">
                {/* Outer Rigid Sleeve */}
                <div className="w-52 h-80 bg-[#FAF7F2] border border-[#C8BEB0] shadow-xl p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-[9px] font-mono text-[#A67C52]">
                    <span>PARIS</span>
                    <span>50 ML</span>
                  </div>
                  <div className="border border-[#A67C52]/50 p-5 text-center space-y-2">
                    <div className="font-serif text-lg tracking-[0.22em] text-[#141210]">ESSÉNORA</div>
                    <div className="w-8 h-px bg-[#A67C52] mx-auto" />
                    <div className="font-serif italic text-base text-[#141210]">Eau de Parfum N°01</div>
                    <div className="text-[9px] uppercase tracking-widest text-[#6D655C]">
                      Fine Fragrance
                    </div>
                  </div>
                  <div className="text-center text-[9px] font-mono text-[#6D655C]">
                    COLD MACERATED · GRASSE
                  </div>
                </div>

                {/* Inner Obsidian Tray */}
                <div className="w-40 h-72 bg-[#141210] p-5 flex flex-col justify-between text-[#C49E6C] shadow-lg">
                  <div className="text-[9px] font-mono tracking-widest">INNER CRADLE</div>
                  <div className="mx-auto">
                    <EssenoraMonogram tone="gold" size={56} />
                  </div>
                  <div className="text-[9px] font-mono text-[#FAF7F2]/60 text-center">
                    MOULDED PULP TRAY
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#A67C52]">
                Two-Piece Telescope Rigid Carton
              </div>
              <h3 className="font-serif text-3xl font-medium text-[#141210]">
                Tactile Unwrapping Architecture
              </h3>
              <p className="text-sm text-[#575049] leading-relaxed">
                An uncoated warm alabaster outer sleeve slides off at a calibrated pneumatic friction
                rate to reveal an obsidian inner plinth lined with custom botanical guilloché
                tissue. Zero EVA foam—100% molded cellulose cradle.
              </p>
            </div>
          </div>
        )}

        {viewMode === 'dieline' && (
          <div className="pt-6 space-y-4">
            <BoxDielineSVG />
            <div className="text-xs text-[#6D655C]">
              Fig. 11c — Production Folding Carton Dieline (1:1 Scale Spec: 74 × 62 × 142 mm,
              350gsm Fedrigoni Materica Limestone with Champagne Foil #872C).
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ── PAGE 12: SKINCARE PACKAGING DESIGN ───────────────────────────────────── */
const Page12SkincarePackaging: React.FC = () => {
  const [showRefill, setShowRefill] = useState(false);

  return (
    <div className="space-y-6">
      {/* Official ESSÉNORA SKIN Packaging Key Visual */}
      <div className="bg-white border border-[#E8E0D5] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 aspect-[3/2] bg-[#E8E0D5]">
          <EssenoraCampaignPhoto variant="skin" className="w-full h-full object-cover" />
        </div>
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#FAF7F2]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#A67C52]">
              ESSÉNORA SKIN · Vessel Suite
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141210] mt-2">
              The Art of Skin &amp; Scent
            </h3>
            <p className="text-xs sm:text-sm text-[#575049] mt-3 leading-relaxed">
              Acid-etched frosted glass vessels paired with satin-gold anodized collars, matte white
              silicone dropper bulbs, and wide brushed-gold jar closures.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-[#E8E0D5] space-y-1.5 text-xs font-mono text-[#575049]">
            <div>01 · Radiance Serum (30 ml)</div>
            <div>02 · Restorative Moisturizer (50 ml)</div>
            <div>03 · Hydrating Serum (30 ml)</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            type: 'dropper' as const,
            name: 'RADIANCE SERUM',
            sub: 'VITAMIN C + PEPTIDES',
            vol: '30 ML',
            material: 'Frosted Acid-Etched Flint Glass',
            closure: 'Matte White Pipette + Brushed Gold Collar',
          },
          {
            type: 'jar' as const,
            name: 'RESTORATIVE MOISTURIZER',
            sub: 'CERAMIDES + BOTANICALS',
            vol: '50 ML',
            material: 'Frosted Thick-Wall Glass Jar',
            closure: 'Brushed Gold Cylindrical Cap + Refill Pod',
          },
          {
            type: 'dropper' as const,
            name: 'HYDRATING SERUM',
            sub: 'HYALURONIC + NIACINAMIDE',
            vol: '30 ML',
            material: 'Frosted Acid-Etched Flint Glass',
            closure: 'Calibrated Glass Pipette + Gold Collar',
          },
        ].map((v) => (
          <div key={v.name} className="bg-white border border-[#E8E0D5] p-6 flex flex-col justify-between">
            <div className="bg-[#FAF7F2] border border-[#E8E0D5] p-6 flex items-center justify-center h-64">
              <SkincareVesselSVG
                type={v.type}
                name={v.name}
                subtitle={v.sub}
                volume={v.vol}
                className="h-52 w-auto"
              />
            </div>
            <div className="mt-5 space-y-2">
              <div className="font-serif text-xl font-medium text-[#141210]">{v.name}</div>
              <div className="text-xs text-[#575049]">
                <span className="font-mono text-[#4A5D4E]">VESSEL:</span> {v.material}
              </div>
              <div className="text-xs text-[#575049]">
                <span className="font-mono text-[#A67C52]">CLOSURE:</span> {v.closure}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Refillable Engineering & Back Label INCI Specimen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E8E0D5] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#141210]">
                Refillable Pod Engineering (Restorative Moisturizer)
              </h3>
              <p className="text-xs text-[#6D655C]">
                Toggle exploded view to inspect replaceable mono-material inner cup.
              </p>
            </div>
            <button
              onClick={() => setShowRefill(!showRefill)}
              className="px-3.5 py-1.5 text-xs font-medium bg-[#141210] text-[#FAF7F2] whitespace-nowrap shrink-0"
            >
              {showRefill ? 'Collapse Assembly' : 'Explode Refill Layers'}
            </button>
          </div>

          <div className="bg-[#FAF7F2] border border-[#E8E0D5] p-6 flex items-center justify-around">
            <svg viewBox="0 0 380 180" className="w-full max-w-md h-auto" fill="none">
              {/* Outer Frosted Glass Base */}
              <rect
                x="110"
                y={showRefill ? 105 : 85}
                width="160"
                height="62"
                rx="8"
                fill="#EDE6DA"
                stroke="#141210"
                strokeWidth="1.2"
              />
              <text x="290" y={showRefill ? 140 : 120} fill="#575049" fontFamily="IBM Plex Mono, monospace" fontSize="8">
                1. GLASS OUTER
              </text>

              {/* Replaceable Refill Pod */}
              <rect
                x="124"
                y={showRefill ? 56 : 80}
                width="132"
                height="44"
                rx="5"
                fill="#4A5D4E"
                fillOpacity="0.22"
                stroke="#4A5D4E"
                strokeWidth="1.2"
                strokeDasharray={showRefill ? 'none' : '3 2'}
              />
              <text x="290" y={showRefill ? 80 : 102} fill="#4A5D4E" fontFamily="IBM Plex Mono, monospace" fontSize="8">
                2. PP REFILL POD
              </text>

              {/* Walnut & Bronze Lid */}
              <rect
                x="112"
                y={showRefill ? 16 : 62}
                width="156"
                height="24"
                rx="4"
                fill="#4A3528"
              />
              <rect x="112" y={showRefill ? 36 : 82} width="156" height="4" fill="#A67C52" />
              <text x="290" y={showRefill ? 32 : 76} fill="#A67C52" fontFamily="IBM Plex Mono, monospace" fontSize="8">
                3. WALNUT CAP
              </text>
            </svg>
          </div>
        </div>

        {/* Actual INCI Back-Label Specimen */}
        <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#D8CFC2] p-6 font-mono text-[11px] text-[#141210] flex flex-col justify-between">
          <div>
            <div className="flex justify-between border-b border-[#141210]/20 pb-2 mb-3">
              <span className="font-semibold">BACK LABEL SPECIMEN</span>
              <span className="tabular-nums">ESN-03 · 30 ML</span>
            </div>
            <p className="text-[10px] leading-relaxed text-[#575049]">
              INGREDIENTS (INCI): Rosa Damascena Flower Water*, Squalane, Glycerin, Bakuchiol
              (2.0%), Rosa Canina Seed Oil*, Hippophae Rhamnoides Oil*, Sodium Hyaluronate,
              Tocopherol, Citronellol, Geraniol. *Certified Organic Grasse Harvest.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#141210]/20 flex items-center justify-between text-[10px] text-[#4A5D4E]">
            <span>PAO: 12M · DERMATOLOGIST TESTED</span>
            <span>MADE IN FRANCE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 13: COMPLETE PRODUCT COLLECTION ─────────────────────────────────── */
const Page13Collection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Fragrance' | 'Skincare' | 'Discovery'>('All');
  const [selectedSKU, setSelectedSKU] = useState<ProductSKU | null>(null);

  const items =
    filter === 'All'
      ? PRODUCT_COLLECTION
      : PRODUCT_COLLECTION.filter((p) => p.category === filter);

  return (
    <div className="space-y-6">
      {/* Signature Trio Campaign Banner */}
      <div className="bg-white border border-[#E8E0D5] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 aspect-[3/2] bg-[#E8E0D5]">
          <EssenoraCampaignPhoto className="w-full h-full object-cover" />
        </div>
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center bg-[#FAF7F2]">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#A67C52]">
            The Core Trio · Essence · Skin · Fragrance
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141210] mt-2">
            Beauty, Beyond the Senses.
          </h3>
          <p className="text-xs sm:text-sm text-[#575049] mt-2 leading-relaxed">
            Anchored by Eau de Parfum N°01, Radiance Repair Serum (30 ml), and Restoring Cream, the
            ESSÉNORA lineup pairs frosted flint glass with warm brushed gold closures.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E8E0D5] p-4">
        <div className="flex items-center gap-1 p-1 bg-[#F0EAE1] rounded">
          {(['All', 'Fragrance', 'Skincare', 'Discovery'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                filter === cat ? 'bg-[#141210] text-[#FAF7F2]' : 'text-[#575049] hover:text-[#141210]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="text-xs font-mono text-[#6D655C] tabular-nums">
          SHOWING {items.length} OF {PRODUCT_COLLECTION.length} CREATIONS
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((sku) => (
          <button
            key={sku.id}
            onClick={() => setSelectedSKU(sku)}
            className="text-left bg-white border border-[#E8E0D5] hover:border-[#A67C52] transition-colors p-6 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#6D655C] tabular-nums mb-3">
                <span>
                  {sku.code} · {sku.category}
                </span>
                <span>{sku.price}</span>
              </div>

              <div className="bg-[#FAF7F2] border border-[#E8E0D5] h-56 flex items-center justify-center p-4 group-hover:bg-[#F0EAE1] transition-colors">
                {sku.vesselType === 'flacon' && (
                  <PerfumeBottleSVG variant="amber" labelTitle={sku.name.toUpperCase()} className="h-48 w-auto" />
                )}
                {sku.vesselType === 'flacon-dark' && (
                  <PerfumeBottleSVG variant="oud" labelTitle={sku.name.toUpperCase()} className="h-48 w-auto" />
                )}
                {(sku.vesselType === 'dropper' ||
                  sku.vesselType === 'jar' ||
                  sku.vesselType === 'lotion' ||
                  sku.vesselType === 'coffret') && (
                  <SkincareVesselSVG
                    type={sku.vesselType}
                    name={sku.name.toUpperCase()}
                    volume={sku.volume.split(' / ')[0]}
                    className="h-44 w-auto"
                  />
                )}
              </div>

              <h3 className="font-serif text-2xl font-medium text-[#141210] mt-4">{sku.name}</h3>
              <div className="text-xs text-[#6D655C] mt-0.5">{sku.frenchSubtitle}</div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E8E0D5] flex items-center justify-between text-xs">
              <span className="font-mono text-[#A67C52] tabular-nums">{sku.volume}</span>
              <span className="text-[#141210] font-medium group-hover:underline">Inspect Notes →</span>
            </div>
          </button>
        ))}
      </div>

      {/* Product Detail Modal */}
      {selectedSKU && (
        <div
          className="fixed inset-0 z-50 bg-[#141210]/70 flex items-center justify-center p-4"
          onClick={() => setSelectedSKU(null)}
        >
          <div
            className="bg-[#FAF7F2] border border-[#D8CFC2] max-w-xl w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSKU(null)}
              aria-label="Close product modal"
              className="absolute top-5 right-5 p-2 text-[#141210] hover:bg-[#E8E0D5]"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="text-xs font-mono text-[#A67C52] tabular-nums">
              {selectedSKU.code} · BATCH {selectedSKU.batchCode}
            </div>
            <h3 className="font-serif text-3xl font-medium text-[#141210] mt-1">
              {selectedSKU.name}
            </h3>
            <div className="text-sm text-[#575049] mt-1">{selectedSKU.frenchSubtitle}</div>

            <div className="mt-6 space-y-3 border-y border-[#E8E0D5] py-5 text-xs">
              <div>
                <span className="font-mono text-[#A67C52] uppercase">Head / Primary · </span>
                <span className="text-[#141210]">{selectedSKU.notesTop}</span>
              </div>
              <div>
                <span className="font-mono text-[#4A5D4E] uppercase">Heart / Complex · </span>
                <span className="text-[#141210]">{selectedSKU.notesHeart}</span>
              </div>
              <div>
                <span className="font-mono text-[#3E272B] uppercase">Base / Finish · </span>
                <span className="text-[#141210]">{selectedSKU.notesBase}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="font-mono tabular-nums text-[#6D655C]">{selectedSKU.volume}</span>
              <span className="font-serif text-2xl font-semibold text-[#141210] tabular-nums">
                {selectedSKU.price}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ── PAGE 14: PRODUCT PHOTOGRAPHY & ART DIRECTION ─────────────────────────── */
const Page14ArtDirection: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Three Studio Art Direction Plates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plate A: Hero Travertine Still Life Photograph */}
        <div className="bg-white border border-[#E8E0D5] p-5 flex flex-col justify-between">
          <div className="relative h-72 overflow-hidden bg-[#E8E0D5]">
            <EssenoraCampaignPhoto className="w-full h-full object-cover" />
          </div>
          <div className="mt-4">
            <div className="text-[11px] font-mono text-[#A67C52]">PLATE 14A · GOLDEN HOUR SHADOWS</div>
            <h4 className="font-serif text-xl font-medium text-[#141210] mt-0.5">
              Dappled Botanical Light on Travertine
            </h4>
            <p className="text-xs text-[#6D655C] mt-1">
              Hard 3200K directional window gobo casting organic leaf shadows across porous travertine
              stone and frosted vessels.
            </p>
          </div>
        </div>

        {/* Plate B: ESSÉNORA PARFUMS Silk & Travertine Arch */}
        <div className="bg-white border border-[#E8E0D5] p-5 flex flex-col justify-between">
          <div className="relative h-72 overflow-hidden bg-[#E8E0D5]">
            <EssenoraCampaignPhoto variant="perfume" className="w-full h-full object-cover" />
          </div>
          <div className="mt-4">
            <div className="text-[11px] font-mono text-[#A67C52]">PLATE 14B · SCULPTURAL GOLD &amp; SILK</div>
            <h4 className="font-serif text-xl font-medium text-[#141210] mt-0.5">
              ESSÉNORA Parfums on Travertine Arch
            </h4>
            <p className="text-xs text-[#6D655C] mt-1">
              Champagne silk drapery, dried botanicals, and specular rim light across the sculpted
              gold flacon cap.
            </p>
          </div>
        </div>

        {/* Plate C: ESSÉNORA SKIN Cream Swatch & Orange Blossom */}
        <div className="bg-white border border-[#E8E0D5] p-5 flex flex-col justify-between">
          <div className="relative h-72 overflow-hidden bg-[#E8E0D5]">
            <EssenoraCampaignPhoto variant="skin" className="w-full h-full object-cover" />
          </div>
          <div className="mt-4">
            <div className="text-[11px] font-mono text-[#4A5D4E]">PLATE 14C · TEXTURE &amp; BOTANICALS</div>
            <h4 className="font-serif text-xl font-medium text-[#141210] mt-0.5">
              ESSÉNORA Skin Formulation Study
            </h4>
            <p className="text-xs text-[#6D655C] mt-1">
              Soft north-window diffusion pairing fresh citrus blossoms with rich whipped emulsion
              swatch textures.
            </p>
          </div>
        </div>
      </div>

      {/* Studio Lighting Diagram & Camera Spec */}
      <div className="bg-white border border-[#E8E0D5] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6">
          <div className="text-xs font-mono uppercase tracking-wider text-[#A67C52] mb-2">
            Overhead Lighting Schematic
          </div>
          <svg viewBox="0 0 420 180" className="w-full h-auto bg-[#FAF7F2] border border-[#E8E0D5]" fill="none">
            <rect x="175" y="75" width="70" height="30" fill="#E8E0D5" stroke="#141210" />
            <circle cx="210" cy="90" r="9" fill="#A67C52" />
            <text x="210" y="122" textAnchor="middle" fill="#141210" fontFamily="IBM Plex Mono, monospace" fontSize="8">
              TRAVERTINE SET
            </text>

            {/* Key Light */}
            <path d="M55 30L95 55L85 70L45 45Z" fill="#141210" />
            <line x1="90" y1="62" x2="195" y2="88" stroke="#A67C52" strokeDasharray="3 3" />
            <text x="36" y="24" fill="#141210" fontFamily="IBM Plex Mono, monospace" fontSize="8">
              KEY 45° + GOBO
            </text>

            {/* Bounce Card */}
            <line x1="340" y1="45" x2="340" y2="125" stroke="#4A5D4E" strokeWidth="3" />
            <text x="348" y="88" fill="#4A5D4E" fontFamily="IBM Plex Mono, monospace" fontSize="8">
              SILK BOUNCE
            </text>

            {/* Camera */}
            <rect x="195" y="146" width="30" height="18" fill="#141210" />
            <text x="210" y="174" textAnchor="middle" fill="#6D655C" fontFamily="IBM Plex Mono, monospace" fontSize="8">
              85MM F/2.8 · ISO 100
            </text>
          </svg>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4 text-xs">
          {[
            { k: 'Camera & Lens', v: 'Leica SL2-S · 85mm Summilux f/2.8' },
            { k: 'Color Grading', v: 'Warm Film LUT (+4 Amber, −6 Cyan)' },
            { k: 'Set Surfaces', v: 'Honed Roman Travertine & Raw Belgian Linen' },
            { k: 'Retouching Rule', v: 'Preserve natural glass bubbles & stone pores' },
          ].map((spec) => (
            <div key={spec.k} className="bg-[#FAF7F2] border border-[#E8E0D5] p-4">
              <div className="font-mono text-[#A67C52] uppercase text-[10px]">{spec.k}</div>
              <div className="text-[#141210] font-medium mt-1.5 leading-snug">{spec.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 15: ADVERTISING CAMPAIGN ────────────────────────────────────────── */
const Page15Campaign: React.FC = () => {
  const [format, setFormat] = useState<'print' | 'ooh' | 'boutique'>('print');

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E8E0D5] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E8E0D5]">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A67C52]">
              Autumn / Winter Global Launch · “Silence in Gold”
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#141210]">
              Multi-Format Campaign Placements
            </h3>
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#F0EAE1] rounded">
            {[
              { id: 'print', label: 'Magazine Spread' },
              { id: 'ooh', label: 'OOH Billboard' },
              { id: 'boutique', label: 'Boutique Lightbox' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setFormat(t.id as typeof format)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  format === t.id ? 'bg-[#141210] text-[#FAF7F2]' : 'text-[#575049]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Format 1: Vogue / Harper's Magazine Double-Page Spread */}
        {format === 'print' && (
          <div className="pt-6">
            <div className="bg-[#E8E0D5] p-6 sm:p-10">
              <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 shadow-2xl border border-[#C8BEB0]">
                {/* Left Spread Page */}
                <div className="bg-[#141210] text-[#FAF7F2] p-8 sm:p-10 flex flex-col justify-between min-h-[380px] border-b md:border-b-0 md:border-r border-white/10">
                  <div className="text-[10px] font-mono tracking-[0.28em] text-[#C49E6C]">
                    ESSÉNORA · PARIS
                  </div>
                  <div className="space-y-4 my-8">
                    <h4 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.05]">
                      Silence
                      <br />
                      <span className="italic text-[#C49E6C]">in Gold.</span>
                    </h4>
                    <p className="text-xs text-[#FAF7F2]/75 max-w-xs leading-relaxed">
                      Eau de Parfum N°01. Distilled from hand-harvested Grasse Centifolia rose and
                      aged Mysore sandalwood.
                    </p>
                  </div>
                  <div className="text-[10px] font-mono tracking-widest opacity-60">
                    32% CONCENTRATION · REFILLABLE FLACON
                  </div>
                </div>

                {/* Right Spread Page */}
                <div className="bg-[#E8E0D5] min-h-[380px] overflow-hidden">
                  <EssenoraCampaignPhoto
                    variant="perfume"
                    className="w-full h-full object-cover"
                    objectPosition="right center"
                  />
                </div>
              </div>
            </div>
            <div className="mt-3 text-xs text-[#6D655C]">
              Fig. 15a — Double-Page Print Spread (420 × 297 mm, Glossy Editorial Insert).
            </div>
          </div>
        )}

        {/* Format 2: Paris Metro / Street OOH Billboard */}
        {format === 'ooh' && (
          <div className="pt-6">
            <div className="bg-[#23201E] p-8 sm:p-12 border border-[#141210]">
              <div className="max-w-3xl mx-auto bg-[#FAF7F2] border-8 border-[#141210] shadow-2xl overflow-hidden">
                <div className="aspect-[3/2] w-full">
                  <EssenoraCampaignPhoto variant="hero" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="max-w-3xl mx-auto mt-3 flex justify-between text-[10px] font-mono text-white/50">
                <span>4×3M METROPOLITAN OOH FORMAT</span>
                <span>CHAMPS-ÉLYSÉES &amp; MILANO BRERA</span>
              </div>
            </div>
          </div>
        )}

        {/* Format 3: Boutique Flagship Window Lightbox */}
        {format === 'boutique' && (
          <div className="pt-6">
            <div className="bg-[#141210] p-10 flex justify-center">
              <div className="max-w-xl w-full bg-[#1D1916] border-4 border-[#A67C52] p-6 text-center text-[#FAF7F2] space-y-4 shadow-2xl">
                <div className="text-[10px] font-mono tracking-[0.3em] text-[#C49E6C]">
                  ESSÉNORA SKIN · FLAGSHIP VITRINE
                </div>
                <div className="aspect-[3/2] w-full overflow-hidden border border-[#A67C52]/40">
                  <EssenoraCampaignPhoto variant="skin" className="w-full h-full object-cover" />
                </div>
                <div className="font-serif italic text-xl">Beauty, Beyond the Senses.</div>
                <div className="text-[10px] font-mono text-white/60">
                  FLAGSHIP LIGHTBOX · 180 × 120 CM
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
