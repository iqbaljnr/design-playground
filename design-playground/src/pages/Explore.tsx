import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, MoreHorizontal, Shuffle, Sliders } from 'lucide-react';
import { motion } from 'motion/react';
import { PageContainer } from '../components/layout/PageContainer';
import {
  EXPLORE_CATEGORIES,
  EXPLORE_STUDIES,
  type ExploreCategory,
  type ExploreStudy,
} from '../content/explore/exploreStudies';
import { ExploreSpecimenVisual } from '../components/explore/ExploreSpecimenVisual';
import { ExploreBreakdownModal } from '../components/explore/ExploreBreakdownModal';

export function Explore() {
  const [activeCategory, setActiveCategory] = useState<ExploreCategory>('all');
  const [selectedStudyId, setSelectedStudyId] = useState<string | null>(null);

  const filteredStudies = useMemo(() => {
    if (activeCategory === 'all') return EXPLORE_STUDIES;
    return EXPLORE_STUDIES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = useMemo(
    () => filteredStudies.findIndex((s) => s.id === selectedStudyId),
    [filteredStudies, selectedStudyId]
  );
  const activeStudy: ExploreStudy | null =
    selectedIndex >= 0 ? filteredStudies[selectedIndex] : null;

  const handleOpenRandom = () => {
    const pool = filteredStudies.length > 0 ? filteredStudies : EXPLORE_STUDIES;
    const randomItem = pool[Math.floor(Math.random() * pool.length)];
    if (randomItem) setSelectedStudyId(randomItem.id);
  };

  const handlePrev = () => {
    if (filteredStudies.length === 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredStudies.length) % filteredStudies.length;
    setSelectedStudyId(filteredStudies[prevIdx].id);
  };

  const handleNext = () => {
    if (filteredStudies.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filteredStudies.length;
    setSelectedStudyId(filteredStudies[nextIdx].id);
  };

  return (
    <PageContainer>
      {/* 1. COMPACT DISCOVERY FILTER HEADER (VISUAL WATERFALL STARTS HIGH) */}
      <section className="border-b border-border-subtle bg-elevated/70">
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-poppins text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-ink">
                Explore Visual Studies
              </h1>
              <p className="mt-1 font-sans text-xs sm:text-sm text-muted-surface">
                Click any reference to inspect its grid, hierarchy, typography, and color breakdown.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleOpenRandom}
                className="inline-flex items-center gap-1.5 rounded-full bg-dark px-4 py-2 font-display text-xs font-semibold text-white hover:bg-brand-magenta transition-colors cursor-pointer"
              >
                <Shuffle size={12} aria-hidden="true" />
                <span>Surprise Me</span>
              </button>
              <Link
                to="/playground"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-4 py-2 font-display text-xs font-semibold text-ink no-underline hover:border-brand-magenta transition-colors"
              >
                <Sliders size={12} aria-hidden="true" />
                <span>Playground</span>
              </Link>
            </div>
          </div>

          {/* Horizontal Category Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter visual studies by discipline"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
            >
              {EXPLORE_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 font-display text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-dark text-white'
                        : 'bg-surface text-muted-surface hover:bg-canvas hover:text-ink'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[11px] text-muted tabular-nums">
              {filteredStudies.length} studies
            </span>
          </div>
        </div>
      </section>

      {/* 2. PINTEREST-STYLE DENSE VISUAL MASONRY WATERFALL */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6 gap-3.5 sm:gap-4 space-y-4 sm:space-y-5">
          {filteredStudies.map((study, idx) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: Math.min(idx * 0.025, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedStudyId(study.id)}
                className="group block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta rounded-2xl"
              >
                {/* Pure Visual Tile (No outer white card padding/border clutter) */}
                <div
                  className={`relative w-full overflow-hidden rounded-2xl border border-black/8 bg-elevated ${study.aspectClass}`}
                >
                  <ExploreSpecimenVisual study={study} interactive />

                  {/* Subtle Top-Left Counter Tag (matching Pinterest carousel indicator) */}
                  <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-full bg-black/65 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                    {study.index}/{EXPLORE_STUDIES.length}
                  </span>

                  {/* Hover Dark Scrim + Inspect Pill */}
                  <div className="pointer-events-none absolute inset-0 z-10 bg-black/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-brand-magenta px-3 py-1 font-display text-[11px] font-semibold text-white shadow-sm">
                      <Eye size={11} aria-hidden="true" />
                      <span>Inspect</span>
                    </div>

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
                      <span className="rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white">
                        {study.categoryLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Minimal 1-Line Caption + More Dots (Pinterest-style) */}
                <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
                  <span className="truncate font-display text-xs font-semibold text-ink group-hover:text-brand-magenta transition-colors">
                    {study.title}
                  </span>
                  <MoreHorizontal
                    size={14}
                    className="shrink-0 text-muted group-hover:text-ink transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </section>

      {/* BREAKDOWN INSPECTOR MODAL */}
      {activeStudy && (
        <ExploreBreakdownModal
          study={activeStudy}
          onClose={() => setSelectedStudyId(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </PageContainer>
  );
}
