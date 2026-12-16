import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Monitor,
  Pause,
  Play,
  Printer,
  RotateCcw,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import {
  EssenoraCampaignPhoto,
  EssenoraMonogram,
  EssenoraWordmark,
  GuillochePatternSVG,
  PerfumeBottleSVG,
  SkincareVesselSVG,
} from './BrandVisuals';

export const PagesCampaign: React.FC<{ pageId: number }> = ({ pageId }) => {
  switch (pageId) {
    case 16:
      return <Page16SocialMedia />;
    case 17:
      return <Page17WebsiteConcept />;
    case 18:
      return <Page18PromotionalVideo />;
    case 19:
      return <Page19BrandGuidelines />;
    case 20:
      return <Page20FinalShowcase />;
    default:
      return null;
  }
};

/* ── PAGE 16: SOCIAL MEDIA CREATIVES ──────────────────────────────────────── */
const Page16SocialMedia: React.FC = () => {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [selectedPost, setSelectedPost] = useState(0);

  const carouselSlides = [
    {
      kicker: '01 / 04 · THE SIGNATURE SCENT',
      headline: 'Thirty-Two Percent Pure Concentration.',
      body: 'Macerated slowly for twelve weeks in Grasse stoneware vessels.',
      bg: '#141210',
      ink: '#FAF7F2',
      visual: <PerfumeBottleSVG variant="amber" className="w-32 h-auto mx-auto" />,
    },
    {
      kicker: '02 / 04 · FRAGRANCE PYRAMID',
      headline: 'Calabrian Bergamot Meets Mysore Sandalwood.',
      body: 'Top: Saffron & Citrus · Heart: Centifolia Rose · Base: Warm Ambroxan.',
      bg: '#FAF7F2',
      ink: '#141210',
      visual: (
        <div className="space-y-3 text-left max-w-[210px] mx-auto py-6">
          {[
            { tier: 'HEAD', note: 'White Saffron, Bergamot', c: '#A67C52' },
            { tier: 'HEART', note: 'Grasse Centifolia Rose', c: '#4A5D4E' },
            { tier: 'BASE', note: 'Aged Mysore Sandalwood', c: '#3E272B' },
          ].map((n) => (
            <div key={n.tier} className="border-b border-[#D8CFC2] pb-2">
              <div className="text-[10px] font-mono" style={{ color: n.c }}>
                {n.tier}
              </div>
              <div className="font-serif text-base text-[#141210]">{n.note}</div>
            </div>
          ))}
        </div>
      ),
    },
    {
      kicker: '03 / 04 · CELLULAR SKINCARE',
      headline: 'Radiance Serum in Frosted Flint Glass.',
      body: 'Vitamin C + Peptides for barrier renewal without synthetic fragrance.',
      bg: '#4A5D4E',
      ink: '#FAF7F2',
      visual: <SkincareVesselSVG type="dropper" className="w-28 h-auto mx-auto" />,
    },
    {
      kicker: '04 / 04 · THE BRAND HOUSE',
      headline: 'Refillable Vessels for Quiet Rituals.',
      body: 'Discover the collection at essénora.paris & flagship boutiques.',
      bg: '#E8E0D5',
      ink: '#141210',
      visual: <EssenoraMonogram tone="dark" size={92} className="mx-auto my-6" />,
    },
  ];

  const feedTiles = [
    { label: 'Hero Trio Feature', bg: '#E8E0D5', text: '#141210', kind: 'bottle' },
    { label: 'Brand Manifesto', bg: '#141210', text: '#C49E6C', kind: 'quote' },
    { label: 'Skincare Ritual', bg: '#4A5D4E', text: '#FAF7F2', kind: 'serum' },
    { label: 'Botanical Seal', bg: '#FAF7F2', text: '#141210', kind: 'monogram' },
    { label: 'Signature Fragrance', bg: '#2A1D1E', text: '#FAF7F2', kind: 'oud' },
    { label: 'Batch Stamp Macro', bg: '#F0EAE1', text: '#141210', kind: 'macro' },
    { label: 'Restorative Cream', bg: '#FAF7F2', text: '#141210', kind: 'jar' },
    { label: 'Silence in Gold', bg: '#A67C52', text: '#FAF7F2', kind: 'headline' },
    { label: 'Discovery Set', bg: '#141210', text: '#FAF7F2', kind: 'coffret' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* 3x3 Curated Instagram Grid */}
      <div className="lg:col-span-5 bg-white border border-[#E8E0D5] p-6">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E8E0D5]">
          <div>
            <div className="text-sm font-semibold text-[#141210]">@essenora.paris</div>
            <div className="text-[11px] text-[#6D655C]">Curated 3×3 Grid Rhythm</div>
          </div>
          <span className="text-[11px] font-mono text-[#A67C52]">9 POSTS</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {feedTiles.map((tile, idx) => (
            <button
              key={tile.label}
              onClick={() => setSelectedPost(idx)}
              style={{ backgroundColor: tile.bg, color: tile.text }}
              className={`aspect-square p-2 flex flex-col items-center justify-center text-center transition-transform ${
                selectedPost === idx ? 'ring-2 ring-[#A67C52] ring-offset-1' : ''
              }`}
            >
              {tile.kind === 'bottle' && (
                <div className="w-full h-full overflow-hidden">
                  <EssenoraCampaignPhoto variant="hero" className="w-full h-full object-cover" />
                </div>
              )}
              {tile.kind === 'oud' && (
                <div className="w-full h-full overflow-hidden">
                  <EssenoraCampaignPhoto variant="perfume" className="w-full h-full object-cover" />
                </div>
              )}
              {tile.kind === 'serum' && (
                <div className="w-full h-full overflow-hidden">
                  <EssenoraCampaignPhoto variant="skin" className="w-full h-full object-cover" />
                </div>
              )}
              {tile.kind === 'jar' && <SkincareVesselSVG type="jar" name="RESTORATIVE CREAM" className="h-14 w-auto" />}
              {tile.kind === 'coffret' && <SkincareVesselSVG type="coffret" className="h-14 w-auto" />}
              {tile.kind === 'monogram' && <EssenoraMonogram tone="dark" size={40} />}
              {tile.kind === 'quote' && (
                <span className="font-serif italic text-[11px] leading-tight">“Presence without volume.”</span>
              )}
              {tile.kind === 'macro' && (
                <span className="font-mono text-[8px] tracking-widest">BATCH GR-26-014</span>
              )}
              {tile.kind === 'headline' && (
                <span className="font-serif text-xs tracking-wider uppercase">Silence in Gold</span>
              )}
            </button>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-[#E8E0D5] text-xs text-[#575049]">
          Selected Tile: <strong className="text-[#141210]">{feedTiles[selectedPost].label}</strong>
        </div>
      </div>

      {/* 4:5 Swipeable Editorial Carousel */}
      <div className="lg:col-span-4 bg-white border border-[#E8E0D5] p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono uppercase tracking-wider text-[#A67C52]">
            4:5 Interactive Carousel
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCarouselIdx((i) => (i === 0 ? carouselSlides.length - 1 : i - 1))}
              aria-label="Previous slide"
              className="p-1.5 border border-[#E8E0D5] hover:border-[#141210]"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCarouselIdx((i) => (i + 1) % carouselSlides.length)}
              aria-label="Next slide"
              className="p-1.5 border border-[#E8E0D5] hover:border-[#141210]"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div
          style={{
            backgroundColor: carouselSlides[carouselIdx].bg,
            color: carouselSlides[carouselIdx].ink,
          }}
          className="aspect-[4/5] p-6 border border-[#D8CFC2] flex flex-col justify-between transition-colors"
        >
          <div className="text-[10px] font-mono opacity-75">
            {carouselSlides[carouselIdx].kicker}
          </div>
          <div className="my-auto py-2">{carouselSlides[carouselIdx].visual}</div>
          <div>
            <h4 className="font-serif text-xl font-medium leading-snug">
              {carouselSlides[carouselIdx].headline}
            </h4>
            <p className="text-[11px] opacity-80 mt-1.5 leading-relaxed">
              {carouselSlides[carouselIdx].body}
            </p>
          </div>
        </div>
      </div>

      {/* 9:16 Vertical Story Mockup */}
      <div className="lg:col-span-3 bg-white border border-[#E8E0D5] p-6 flex flex-col items-center">
        <div className="w-full text-xs font-mono uppercase tracking-wider text-[#6D655C] mb-4">
          9:16 Story Frame
        </div>
        <div className="w-52 aspect-[9/16] bg-[#141210] text-[#FAF7F2] p-5 border-4 border-[#2A2521] flex flex-col justify-between">
          <div className="flex gap-1">
            <div className="h-0.5 flex-1 bg-[#FAF7F2]" />
            <div className="h-0.5 flex-1 bg-white/30" />
            <div className="h-0.5 flex-1 bg-white/30" />
          </div>
          <div className="text-center space-y-3">
            <div className="text-[9px] font-mono tracking-[0.25em] text-[#C49E6C]">NEW RELEASE</div>
            <PerfumeBottleSVG variant="amber" className="w-28 h-auto mx-auto" />
            <div className="font-serif italic text-lg">Eau de Parfum N°01</div>
          </div>
          <div className="border border-[#C49E6C] py-1.5 text-center text-[10px] font-mono tracking-wider text-[#C49E6C]">
            SHOP FRAGRANCE ↑
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 17: WEBSITE LANDING PAGE CONCEPT ────────────────────────────────── */
const Page17WebsiteConcept: React.FC = () => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [bagCount, setBagCount] = useState(1);
  const [activeNote, setActiveNote] = useState<'saffron' | 'rose' | 'sandal'>('saffron');

  const noteDescriptions = {
    saffron: 'White Saffron & Calabrian Bergamot — Crisp luminosity at first mist.',
    rose: 'Grasse Centifolia Rose — Hand-picked at dawn in May for honeyed depth.',
    sandal: 'Aged Mysore Sandalwood — Creamy mineral warmth lingering for 14 hours.',
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#E8E0D5] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs font-mono text-[#6D655C]">
          INTERACTIVE E-COMMERCE PROTOTYPE · CLICK CONTROLS INSIDE FRAME
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#F0EAE1] rounded">
          <button
            onClick={() => setViewport('desktop')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 ${
              viewport === 'desktop' ? 'bg-[#141210] text-[#FAF7F2]' : 'text-[#575049]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> Desktop 1440
          </button>
          <button
            onClick={() => setViewport('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 ${
              viewport === 'mobile' ? 'bg-[#141210] text-[#FAF7F2]' : 'text-[#575049]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> Mobile 390
          </button>
        </div>
      </div>

      {/* Browser Mockup Frame */}
      <div className="bg-[#E8E0D5] p-4 sm:p-8 flex justify-center">
        <div
          className={`bg-[#FAF7F2] border border-[#C8BEB0] shadow-2xl overflow-hidden transition-all duration-200 ${
            viewport === 'mobile' ? 'w-[360px]' : 'w-full'
          }`}
        >
          {/* Browser Chrome */}
          <div className="bg-[#F0EAE1] border-b border-[#D8CFC2] px-4 py-2 flex items-center justify-between text-[11px] font-mono text-[#6D655C]">
            <span>essenora.paris</span>
            <span>SSL · FLAGSHIP BOUTIQUE</span>
          </div>

          {/* Embedded Website 3-Zone Top Bar */}
          <div className="px-6 py-4 border-b border-[#E8E0D5] flex items-center justify-between gap-4">
            <span className="font-serif text-lg tracking-[0.2em] font-medium text-[#141210]">
              ESSÉNORA
            </span>
            {viewport === 'desktop' && (
              <div className="flex items-center gap-6 text-xs text-[#575049]">
                <span>Fragrance</span>
                <span>Skincare</span>
                <span>Refills</span>
                <span>Our Story</span>
              </div>
            )}
            <button
              onClick={() => setBagCount((c) => c + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141210] text-[#FAF7F2] text-xs whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Bag ({bagCount})
            </button>
          </div>

          {/* Embedded Hero Section */}
          <div
            className={`grid ${
              viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-12'
            } items-stretch`}
          >
            <div
              className={`${
                viewport === 'mobile' ? '' : 'col-span-7'
              } p-8 sm:p-10 flex flex-col justify-center space-y-4`}
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#A67C52]">
                Collection 01 · Essence · Skin · Fragrance
              </div>
              <h4 className="font-serif text-3xl sm:text-4xl font-medium text-[#141210] leading-tight">
                Eau de Parfum N°01
              </h4>
              <p className="text-xs text-[#575049] leading-relaxed max-w-md">
                A luminous study in Grasse Centifolia rose, white saffron, and aged Mysore
                sandalwood, housed in refillable fluted flint glass.
              </p>

              {/* Interactive Olfactory Note Selector */}
              <div className="pt-2">
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {[
                    { id: 'saffron', label: '01 Saffron' },
                    { id: 'rose', label: '02 Centifolia' },
                    { id: 'sandal', label: '03 Sandalwood' },
                  ].map((n) => (
                    <button
                      key={n.id}
                      onClick={() => setActiveNote(n.id as typeof activeNote)}
                      className={`px-2.5 py-1 text-[11px] border transition-colors ${
                        activeNote === n.id
                          ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                          : 'bg-white text-[#141210] border-[#D8CFC2]'
                      }`}
                    >
                      {n.label}
                    </button>
                  ))}
                </div>
                <div className="text-[11px] text-[#575049] bg-[#F0EAE1] p-2.5 border border-[#E8E0D5]">
                  {noteDescriptions[activeNote]}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={() => setBagCount((c) => c + 1)}
                  className="px-5 py-2.5 bg-[#141210] text-[#FAF7F2] text-xs font-medium hover:bg-[#2C2723]"
                >
                  Add 50 ml — €245
                </button>
                <span className="text-xs font-mono text-[#6D655C]">Complimentary Sample Vial</span>
              </div>
            </div>

            <div
              className={`${
                viewport === 'mobile' ? 'aspect-[3/2]' : 'col-span-5'
              } bg-[#EAE2D6] overflow-hidden`}
            >
              <EssenoraCampaignPhoto
                className="w-full h-full object-cover"
                objectPosition="left center"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── PAGE 18: PROMOTIONAL AI VIDEO ────────────────────────────────────────── */
const Page18PromotionalVideo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // 0 to 30 seconds

  const scenes = [
    { start: 0, end: 6, title: '01 · Dawn Mist in Grasse', prompt: 'Macro slow-motion morning dew on Rosa Centifolia petals, warm 3200K golden sunbeam, 35mm Leica anamorphic.' },
    { start: 6, end: 12, title: '02 · Golden Absolute Drop', prompt: 'Viscous amber perfume droplet falling in ultra slow-motion onto honed Roman travertine stone.' },
    { start: 12, end: 18, title: '03 · Fluted Glass Caustics', prompt: 'Orbital dolly around fluted crystal flacon casting warm refracted light waves across limestone wall.' },
    { start: 18, end: 24, title: '04 · Botanical Skin Ritual', prompt: 'Soft diffused editorial close-up of warm fingertips applying smoked olive serum onto luminous skin.' },
    { start: 24, end: 30, title: '05 · Monogram & Finale', prompt: 'Chiaroscuro fade to obsidian slate, brushed champagne gold foil ESSÉNORA wordmark reveal.' },
  ];

  const activeSceneIdx = Math.min(
    scenes.length - 1,
    Math.floor((progress / 30) * scenes.length)
  );

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 30 ? 0 : +(prev + 0.1).toFixed(1)));
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const t = progress;

    // Background mood transitions by scene
    const bgColors = ['#2A2F28', '#33261C', '#E8DFD3', '#222723', '#141210'];
    ctx.fillStyle = bgColors[activeSceneIdx];
    ctx.fillRect(0, 0, w, h);

    // Subtle caustic light waves
    for (let i = 0; i < 6; i++) {
      const grad = ctx.createRadialGradient(
        w * (0.3 + 0.4 * Math.sin(t * 0.4 + i)),
        h * (0.4 + 0.25 * Math.cos(t * 0.3 + i)),
        10,
        w * 0.5,
        h * 0.5,
        240
      );
      grad.addColorStop(0, activeSceneIdx === 2 ? 'rgba(166, 124, 82, 0.24)' : 'rgba(196, 158, 108, 0.16)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // Center Flacon / Visual Motif
    const scale = 1 + 0.04 * Math.sin(t * 0.6);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(scale, scale);

    if (activeSceneIdx < 4) {
      // Minimalist Gold Architectural Frame
      ctx.strokeStyle = activeSceneIdx === 2 ? 'rgba(20, 18, 16, 0.35)' : 'rgba(196, 158, 108, 0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(-140, -90, 280, 180);
    }

    ctx.fillStyle = activeSceneIdx === 2 ? '#141210' : '#FAF7F2';
    ctx.textAlign = 'center';
    ctx.font = '500 34px "Cormorant Garamond", Georgia, serif';
    const titles = [
      'The Essence of Silence',
      'Cold-Distilled in Grasse',
      'Sculpted in Flint Glass',
      'Rituals of Quietude',
      'ESSÉNORA',
    ];
    ctx.fillText(titles[activeSceneIdx], 0, -6);

    ctx.fillStyle = activeSceneIdx === 2 ? '#A67C52' : '#C49E6C';
    ctx.font = '400 11px "IBM Plex Mono", monospace';
    ctx.fillText(`SCENE 0${activeSceneIdx + 1} · ESSENCE · SKIN · FRAGRANCE`, 0, 24);
    ctx.restore();
  }, [progress, activeSceneIdx]);

  return (
    <div className="space-y-6">
      {/* Kinetic Video Player */}
      <div className="bg-[#141210] border border-[#2D2722] p-5 sm:p-6 text-[#FAF7F2]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <div className="text-[11px] font-mono text-[#C49E6C] uppercase tracking-wider">
              30s Brand Launch Film · “The Essence of Silence”
            </div>
            <div className="font-serif text-xl mt-0.5">{scenes[activeSceneIdx].title}</div>
          </div>
          <div className="font-mono text-xs tabular-nums text-white/75">
            00:{progress.toFixed(0).padStart(2, '0')} / 00:30
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={800}
          height={360}
          className="w-full h-auto border border-white/10"
        />

        {/* Scrubber & Controls */}
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C49E6C] text-[#141210] text-xs font-medium whitespace-nowrap shrink-0"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause Film' : 'Play Film'}
          </button>
          <button
            onClick={() => {
              setProgress(0);
              setIsPlaying(true);
            }}
            aria-label="Restart film"
            className="p-2 border border-white/20 text-white hover:border-[#C49E6C]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <input
            type="range"
            min={0}
            max={30}
            step={0.1}
            value={progress}
            onChange={(e) => setProgress(parseFloat(e.target.value))}
            aria-label="Video timeline scrubber"
            className="flex-1 accent-[#C49E6C]"
          />
        </div>
      </div>

      {/* 5-Frame AI Director Storyboard */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {scenes.map((sc, idx) => (
          <button
            key={sc.title}
            onClick={() => setProgress(sc.start)}
            className={`text-left p-4 border transition-colors ${
              activeSceneIdx === idx
                ? 'bg-[#141210] text-[#FAF7F2] border-[#A67C52]'
                : 'bg-white text-[#141210] border-[#E8E0D5] hover:border-[#A67C52]'
            }`}
          >
            <div className="text-[10px] font-mono text-[#A67C52] tabular-nums">
              00:{String(sc.start).padStart(2, '0')}–00:{String(sc.end).padStart(2, '0')}
            </div>
            <div className="font-serif text-base font-medium mt-1">{sc.title.split(' · ')[1]}</div>
            <p className="text-[11px] opacity-75 mt-2 leading-relaxed">{sc.prompt}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

/* ── PAGE 19: BRAND GUIDELINES ────────────────────────────────────────────── */
const Page19BrandGuidelines: React.FC = () => {
  const rules = [
    {
      section: '01 · Identity & Spacing',
      doRule: 'Maintain 1× cap-height clear space around the ESSÉNORA wordmark on all packaging and digital headers.',
      dontRule: 'Never place the monogram directly over busy floral photography without a dark or alabaster scrim.',
      specimen: (
        <div className="flex items-center justify-around py-4 bg-[#FAF7F2] border border-[#E8E0D5]">
          <div className="border border-dashed border-[#4A5D4E] p-3">
            <EssenoraWordmark size="sm" />
          </div>
          <span className="text-xs font-mono text-[#4A5D4E]">PASS · 1X ZONE</span>
        </div>
      ),
    },
    {
      section: '02 · Typography Hierarchy',
      doRule: 'Pair Cormorant Garamond titles with Plus Jakarta Sans body copy and IBM Plex Mono batch specs.',
      dontRule: 'Never use system fonts, heavy drop-shadows, or stretched condensed display styles.',
      specimen: (
        <div className="p-4 bg-[#FAF7F2] border border-[#E8E0D5] space-y-1">
          <div className="font-serif text-xl text-[#141210]">Eau de Parfum N°01</div>
          <div className="font-sans text-xs text-[#575049]">Cold-macerated botanical fragrance</div>
          <div className="font-mono text-[10px] text-[#A67C52]">50 ML · BATCH GR-26-014</div>
        </div>
      ),
    },
    {
      section: '03 · Packaging Substrates',
      doRule: 'Print labels exclusively on 350gsm uncoated cotton stock with Soy Ink and #872C hot foil.',
      dontRule: 'Prohibit glossy UV-coated plastics, foam inserts, or bright synthetic shrink-wrap.',
      specimen: (
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#FAF7F2] border border-[#D8CFC2] p-2.5 text-[10px] font-mono">350gsm Cotton</div>
          <div className="bg-[#141210] text-[#C49E6C] p-2.5 text-[10px] font-mono">Foil #872C</div>
          <div className="bg-[#4A5D4E] text-[#FAF7F2] p-2.5 text-[10px] font-mono">40% PCR Glass</div>
        </div>
      ),
    },
    {
      section: '04 · Photography & Light',
      doRule: 'Use warm 3200K directional sunlight, honed travertine pedestals, and natural glass caustics.',
      dontRule: 'Avoid neon studio gels, harsh ring-light reflections, or overly airbrushed textures.',
      specimen: (
        <div className="h-16 bg-gradient-to-r from-[#FAF7F2] via-[#E8E0D5] to-[#C49E6C]/40 border border-[#E8E0D5] flex items-center px-4 justify-between text-xs font-mono text-[#141210]">
          <span>3200K WARM KEY</span>
          <span>RAW STONE + GLASS</span>
        </div>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {rules.map((r) => (
        <div key={r.section} className="bg-white border border-[#E8E0D5] p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A67C52] mb-3">
              {r.section}
            </div>
            {r.specimen}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E8E0D5] text-xs">
            <div>
              <div className="font-mono text-[#4A5D4E] uppercase mb-1">Standard</div>
              <p className="text-[#141210] leading-relaxed">{r.doRule}</p>
            </div>
            <div>
              <div className="font-mono text-[#8C2D2D] uppercase mb-1">Avoid</div>
              <p className="text-[#575049] leading-relaxed">{r.dontRule}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ── PAGE 20: FINAL PROJECT SHOWCASE & SKILLS ─────────────────────────────── */
const Page20FinalShowcase: React.FC = () => {
  const skills = [
    { area: 'Brand Strategy & Naming', tools: 'Competitive Audit, Positioning Matrix, Verbal Architecture' },
    { area: 'Identity & Monogram Craft', tools: 'Golden Ratio Construction, Bespoke É·N Seal, Type Systems' },
    { area: 'Structural Packaging', tools: 'Sculpted Glass Elevations, CAD Dielines, Refill Engineering' },
    { area: 'Art Direction & Campaign', tools: 'Travertine Studio Lighting, Print Spreads, OOH & Social' },
    { area: 'Digital & Motion', tools: 'Interactive Storefront UI/UX, AI Video Storyboarding' },
  ];

  return (
    <div className="space-y-6">
      {/* Cohesive Brand Ecosystem Tabletop Composition */}
      <div className="bg-[#141210] text-[#FAF7F2] border border-[#2D2722] p-8 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#C49E6C]">
              Complete Brand Ecosystem · 2026
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-medium mt-1">
              ESSÉNORA — Brand Ecosystem Showcase
            </h3>
          </div>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#C49E6C] text-[#141210] text-xs font-medium hover:bg-[#D4B080] no-print whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save PDF
          </button>
        </div>

        {/* Three Official Key Visuals Across Brand, Fragrance & Skin */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="border border-white/15 overflow-hidden bg-[#1D1916]">
            <div className="aspect-[3/2]">
              <EssenoraCampaignPhoto variant="hero" className="w-full h-full object-cover" />
            </div>
            <div className="p-3 text-[11px] font-mono text-[#C49E6C]">
              01 · ESSENCE · SKIN · FRAGRANCE
            </div>
          </div>
          <div className="border border-white/15 overflow-hidden bg-[#1D1916]">
            <div className="aspect-[3/2]">
              <EssenoraCampaignPhoto variant="perfume" className="w-full h-full object-cover" />
            </div>
            <div className="p-3 text-[11px] font-mono text-[#C49E6C]">
              02 · ESSÉNORA FRAGRANCE
            </div>
          </div>
          <div className="border border-white/15 overflow-hidden bg-[#1D1916]">
            <div className="aspect-[3/2]">
              <EssenoraCampaignPhoto variant="skin" className="w-full h-full object-cover" />
            </div>
            <div className="p-3 text-[11px] font-mono text-[#C49E6C]">
              03 · ESSÉNORA SKIN
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 items-end bg-[#1D1916] border border-white/10 p-6 sm:p-8">
          <div className="flex flex-col items-center">
            <PerfumeBottleSVG variant="amber" labelTitle="EAU DE PARFUM N°01" className="h-52 w-auto" />
            <span className="mt-3 text-[11px] font-mono text-[#C49E6C]">01 · Eau de Parfum N°01</span>
          </div>
          <div className="flex flex-col items-center">
            <SkincareVesselSVG type="dropper" name="RADIANCE SERUM" className="h-48 w-auto" />
            <span className="mt-3 text-[11px] font-mono text-[#C49E6C]">02 · Radiance Repair Serum</span>
          </div>
          <div className="flex flex-col items-center">
            <SkincareVesselSVG type="jar" name="RESTORING CREAM" className="h-40 w-auto" />
            <span className="mt-3 text-[11px] font-mono text-[#C49E6C]">03 · Restoring Cream</span>
          </div>
          <div className="space-y-4">
            {/* Stationary & Guilloche Card */}
            <div className="bg-[#FAF7F2] text-[#141210] p-4 border border-[#C49E6C]">
              <EssenoraWordmark size="sm" showCrest showOrigin />
            </div>
            <GuillochePatternSVG inverted />
            <span className="block text-center text-[11px] font-mono text-[#C49E6C]">
              04 · Stationery &amp; Tissue
            </span>
          </div>
        </div>
      </div>

      {/* Multidisciplinary Skills & Credits */}
      <div className="bg-white border border-[#E8E0D5] p-6 sm:p-8">
        <h4 className="font-serif text-2xl font-medium text-[#141210] mb-5">
          Demonstrated Disciplines &amp; Craft
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {skills.map((s, idx) => (
            <div key={s.area} className="bg-[#FAF7F2] border border-[#E8E0D5] p-4">
              <div className="text-[11px] font-mono text-[#A67C52] tabular-nums">0{idx + 1}</div>
              <div className="font-serif text-lg font-medium text-[#141210] mt-1 leading-snug">
                {s.area}
              </div>
              <p className="text-xs text-[#575049] mt-2 leading-relaxed">{s.tools}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
