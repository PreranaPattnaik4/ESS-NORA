import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, X } from 'lucide-react';
import { PORTFOLIO_PAGES } from './data/brandData';
import { PagesIdentity } from './components/PagesIdentity';
import { PagesPackaging } from './components/PagesPackaging';
import { PagesCampaign } from './components/PagesCampaign';

export default function App() {
  const [activePageId, setActivePageId] = useState<number>(1);
  const [showOverview, setShowOverview] = useState<boolean>(false);

  const currentPage =
    PORTFOLIO_PAGES.find((p) => p.id === activePageId) || PORTFOLIO_PAGES[0];

  const goToPage = (id: number) => {
    const clamped = Math.max(1, Math.min(20, id));
    setActivePageId(clamped);
    setShowOverview(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'Escape' && showOverview) {
        setShowOverview(false);
      } else if (e.key === 'ArrowRight' && !showOverview) {
        setActivePageId((prev) => Math.min(20, prev + 1));
      } else if (e.key === 'ArrowLeft' && !showOverview) {
        setActivePageId((prev) => Math.max(1, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showOverview]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#141210] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E8E0D5]">
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element wordmark */}
          <button
            onClick={() => goToPage(1)}
            className="font-serif text-xl tracking-[0.22em] font-medium text-[#141210] whitespace-nowrap shrink-0 text-left"
          >
            ESSÉNORA
          </button>

          {/* Zone 2: 5 concise single-line section links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575049]">
            {[
              { label: 'Cover', page: 1 },
              { label: 'Strategy', page: 3 },
              { label: 'Identity', page: 6 },
              { label: 'Packaging', page: 11 },
              { label: 'Campaign', page: 15 },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => goToPage(item.page)}
                className="hover:text-[#141210] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            onClick={() => setShowOverview(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#141210] text-[#FAF7F2] hover:bg-[#2C2723] transition-colors whitespace-nowrap shrink-0"
          >
            <Grid className="w-3.5 h-3.5" />
            All 20 Pages
          </button>
        </div>
      </header>

      {/* Main 1440px Monograph Layout */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row">
        {/* Left Persistent 20-Page Chapter Rail (Desktop) */}
        <aside className="hidden lg:block w-72 shrink-0 border-r border-[#E8E0D5] bg-[#F5F0E8]/60 p-6">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6D655C] mb-4">
            Monograph Index (01–20)
          </div>
          <ol className="space-y-1">
            {PORTFOLIO_PAGES.map((page) => {
              const isActive = page.id === activePageId;
              return (
                <li key={page.id}>
                  <button
                    onClick={() => goToPage(page.id)}
                    className={`w-full text-left px-3 py-2 text-xs flex items-baseline gap-3 transition-colors ${
                      isActive
                        ? 'bg-[#141210] text-[#FAF7F2] font-medium'
                        : 'text-[#575049] hover:bg-[#EDE6DC] hover:text-[#141210]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums shrink-0 ${
                        isActive ? 'text-[#C49E6C]' : 'text-[#A67C52]'
                      }`}
                    >
                      {page.code}
                    </span>
                    <span className="truncate">{page.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        {/* Active Page Canvas */}
        <main className="flex-1 min-w-0 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            {/* Mobile Page Selector */}
            <div className="lg:hidden mb-6 pb-4 border-b border-[#E8E0D5] flex items-center justify-between gap-3">
              <label htmlFor="mobile-page-select" className="text-xs font-mono text-[#6D655C] shrink-0">
                PAGE
              </label>
              <select
                id="mobile-page-select"
                value={activePageId}
                onChange={(e) => goToPage(Number(e.target.value))}
                className="flex-1 bg-white border border-[#D8CFC2] px-3 py-2 text-xs text-[#141210]"
              >
                {PORTFOLIO_PAGES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} — {p.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Page Editorial Header (Unboxed Metadata + Balanced Display Title) */}
            {activePageId !== 1 && (
              <div className="mb-8 pb-6 border-b border-[#E8E0D5]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#6D655C] tabular-nums">
                  <span className="text-[#A67C52]">Page {currentPage.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentPage.section}</span>
                  <span aria-hidden="true">·</span>
                  <span>ESSÉNORA Brand Monograph</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141210] mt-2">
                  {currentPage.title}
                </h1>
                <p className="text-sm text-[#575049] mt-1.5 max-w-2xl">
                  {currentPage.subtitle}
                </p>
              </div>
            )}

            {/* Active Page Content */}
            <div>
              {activePageId <= 10 && (
                <PagesIdentity pageId={activePageId} onNavigate={goToPage} />
              )}
              {activePageId >= 11 && activePageId <= 15 && (
                <PagesPackaging pageId={activePageId} />
              )}
              {activePageId >= 16 && <PagesCampaign pageId={activePageId} />}
            </div>
          </div>

          {/* Bottom Page Turner Controls */}
          <div className="mt-12 pt-6 border-t border-[#E8E0D5] flex items-center justify-between gap-4 no-print">
            <button
              onClick={() => goToPage(activePageId - 1)}
              disabled={activePageId === 1}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#D8CFC2] bg-white text-[#141210] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#141210] transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Page
            </button>

            <div className="text-xs font-mono text-[#6D655C] tabular-nums">
              Page {currentPage.code} of 20
            </div>

            <button
              onClick={() => goToPage(activePageId + 1)}
              disabled={activePageId === 20}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#141210] text-[#FAF7F2] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#2C2723] transition-colors whitespace-nowrap shrink-0"
            >
              Next Page
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>

      {/* 20-Page Contact Sheet Index Modal */}
      {showOverview && (
        <div
          className="fixed inset-0 z-50 bg-[#141210]/85 backdrop-blur-sm overflow-y-auto p-6 sm:p-10"
          onClick={() => setShowOverview(false)}
        >
          <div
            className="max-w-6xl mx-auto bg-[#FAF7F2] border border-[#D8CFC2] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E8E0D5]">
              <div>
                <div className="text-xs font-mono text-[#A67C52] uppercase tracking-widest">
                  ESSÉNORA · 20-Page Contact Sheet
                </div>
                <h2 className="font-serif text-3xl font-medium text-[#141210] mt-1">
                  Select Any Monograph Plate
                </h2>
              </div>
              <button
                onClick={() => setShowOverview(false)}
                aria-label="Close overview"
                className="p-2.5 border border-[#D8CFC2] text-[#141210] hover:bg-[#E8E0D5]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PORTFOLIO_PAGES.map((page) => {
                const active = page.id === activePageId;
                return (
                  <button
                    key={page.id}
                    onClick={() => goToPage(page.id)}
                    className={`text-left p-5 border transition-colors flex flex-col justify-between min-h-[120px] ${
                      active
                        ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                        : 'bg-white text-[#141210] border-[#E8E0D5] hover:border-[#A67C52]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums opacity-70">
                      <span>{page.code}</span>
                      <span>{page.section}</span>
                    </div>
                    <div className="mt-4">
                      <div className="font-serif text-lg font-medium leading-snug">
                        {page.title}
                      </div>
                      <div className="text-[11px] opacity-70 mt-1 line-clamp-1">
                        {page.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
