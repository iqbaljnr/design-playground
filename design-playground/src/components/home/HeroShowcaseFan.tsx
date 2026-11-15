import { useState, useRef, MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Sparkles, Sliders, Type, Grid as GridIcon, Layers, Palette } from 'lucide-react';

export interface ShowcaseCardData {
  id: string;
  num: string;
  category: string;
  title: string;
  subtitle: string;
  route: string;
  baseRotate: number;
  baseX: number;
  baseY: number;
  bgClass: string;
  textClass: string;
  badgeClass: string;
  icon: typeof Sparkles;
  renderVisual: () => React.ReactNode;
}

const SHOWCASE_CARDS: ShowcaseCardData[] = [
  {
    id: 'card-thinking',
    num: '01',
    category: 'Visual Thinking',
    title: 'Visual Communication',
    subtitle: 'Design vs Art · Problem Solving',
    route: '/learn/chapter-01',
    baseRotate: -17,
    baseX: -190,
    baseY: 28,
    bgClass: 'bg-[#14161A] border-[#2A2E38] text-white',
    textClass: 'text-white',
    badgeClass: 'bg-white/10 text-white border-white/15',
    icon: Sparkles,
    renderVisual: () => (
      <div className="relative h-full w-full overflow-hidden p-4 flex flex-col justify-between">
        {/* Star dust constellation points */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-4 left-6 h-1 w-1 rounded-full bg-white" />
          <div className="absolute top-12 right-8 h-1 w-1 rounded-full bg-white/70" />
          <div className="absolute top-24 left-14 h-1.5 w-1.5 rounded-full bg-white" />
          <div className="absolute bottom-16 right-12 h-1 w-1 rounded-full bg-white/60" />
          <div className="absolute bottom-8 left-8 h-1 w-1 rounded-full bg-white/80" />
          <svg className="absolute inset-0 h-full w-full stroke-white/15" viewBox="0 0 200 240" fill="none">
            <line x1="24" y1="16" x2="56" y2="96" strokeWidth="0.75" strokeDasharray="3 3" />
            <line x1="56" y1="96" x2="140" y2="48" strokeWidth="0.75" strokeDasharray="3 3" />
            <line x1="140" y1="48" x2="160" y2="180" strokeWidth="0.75" strokeDasharray="3 3" />
          </svg>
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-white/70">
            01 · Mindset
          </span>
          <span className="h-2 w-2 rounded-full bg-white" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center my-auto py-3">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/5">
            <div className="h-10 w-10 rotate-45 border border-white/60 transition-transform duration-500 hover:rotate-90" />
            <div className="absolute h-4 w-4 rounded-full bg-white" />
          </div>
          <span className="mt-3 font-mono text-[9px] font-semibold text-white/60">
            Focus on purpose
          </span>
        </div>

        <div className="relative z-10 border-t border-white/10 pt-2.5">
          <p className="font-display text-xs font-bold text-white">
            Visual Communication
          </p>
          <p className="mt-0.5 font-mono text-[9px] text-white/60">
            Accountable to a brief
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'card-elements',
    num: '02',
    category: 'Elements',
    title: 'Design Building Blocks',
    subtitle: 'Line, Form & Space Breathing',
    route: '/learn/chapter-02',
    baseRotate: -10,
    baseX: -115,
    baseY: 10,
    bgClass: 'bg-[#E2E6EC] border-[#B8BFCA] text-ink',
    textClass: 'text-ink',
    badgeClass: 'bg-black/10 text-ink border-black/15',
    icon: Sliders,
    renderVisual: () => (
      <div className="relative h-full w-full overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-ink/70">
            02 · Elements
          </span>
          <span className="rounded-full bg-black/10 px-2 py-0.5 font-mono text-[8.5px] font-bold text-ink">
            Raw Form
          </span>
        </div>

        {/* Minimal geometric forms */}
        <div className="my-auto flex flex-col items-center justify-center py-2">
          <div className="relative h-20 w-24">
            <div className="absolute top-1 left-2 h-14 w-14 rounded-full border-2 border-ink/80 bg-white/40 shadow-xs" />
            <div className="absolute bottom-1 right-2 h-12 w-16 rounded-xl border-2 border-ink bg-ink/10" />
            <div className="absolute top-7 left-10 h-0.5 w-12 bg-brand-magenta" />
          </div>
          <span className="mt-2 font-mono text-[9px] font-bold text-ink/70">
            Line · Shape · Space
          </span>
        </div>

        <div className="border-t border-black/10 pt-2.5">
          <p className="font-display text-xs font-extrabold text-ink">
            Design Building Blocks
          </p>
          <p className="mt-0.5 font-mono text-[9px] text-muted-surface">
            Pure visual foundation
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'card-color',
    num: '03',
    category: 'Color Theory',
    title: 'Color Harmony & 60-30-10',
    subtitle: 'Emotional Hue & WCAG Contrast',
    route: '/design-guide',
    baseRotate: -3,
    baseX: -40,
    baseY: 2,
    bgClass: 'bg-[#C26707] border-[#8F4702] text-white',
    textClass: 'text-white',
    badgeClass: 'bg-black/20 text-white border-white/20',
    icon: Palette,
    renderVisual: () => (
      <div className="relative h-full w-full overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-white/90">
            03 · Color
          </span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[8.5px] font-bold text-white">
            60-30-10
          </span>
        </div>

        {/* Abstract color spectrum & topography */}
        <div className="my-auto flex flex-col items-center justify-center py-2">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <div className="h-18 w-18 rounded-full border-4 border-white/30 border-t-white border-r-[#FDE047] animate-spin [animation-duration:12s]" />
            <div className="absolute flex flex-col items-center justify-center rounded-full bg-black/30 h-11 w-11">
              <span className="font-display text-[10px] font-black text-white">4.5:1</span>
              <span className="font-mono text-[7px] text-white/80">WCAG</span>
            </div>
          </div>
          <span className="mt-2 font-mono text-[9px] font-bold text-white/90">
            Hue &amp; Harmony
          </span>
        </div>

        <div className="border-t border-white/20 pt-2.5">
          <p className="font-display text-xs font-extrabold text-white">
            Color Theory &amp; Contrast
          </p>
          <p className="mt-0.5 font-mono text-[9px] text-white/80">
            Functional guidance
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'card-typography',
    num: '04',
    category: 'Typography',
    title: 'Stories in Motion',
    subtitle: 'Modular Scale & Readability',
    route: '/design-guide',
    baseRotate: 3,
    baseX: 35,
    baseY: 4,
    bgClass: 'bg-[#FFFFFF] border-[#D4D0CE] text-ink',
    textClass: 'text-ink',
    badgeClass: 'bg-[#FCECF1] text-brand-magenta border-[#F2B8CD]',
    icon: Type,
    renderVisual: () => (
      <div className="relative h-full w-full overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-brand-magenta">
            04 · Typography
          </span>
          <span className="rounded-full bg-brand-magenta px-2 py-0.5 font-mono text-[8.5px] font-bold text-white">
            Pillar 02
          </span>
        </div>

        {/* Micro-editorial typographic column resembling the reference image */}
        <div className="my-auto space-y-2 py-1">
          <h4 className="font-display text-lg font-black tracking-tight text-ink leading-none">
            Stories in Motion.
          </h4>
          <div className="space-y-1 font-mono text-[7px] text-muted leading-tight border-l border-ink/20 pl-2">
            <p>DESIGN TO UI/UX CURRICULUM</p>
            <p>MODULAR SCALE: H1 32 · BODY 16</p>
            <p>BALANCED LINE HEIGHT 140%</p>
            <p>INTENTIONAL VISUAL HIERARCHY</p>
          </div>
          <div className="flex items-center gap-1.5 pt-1">
            <span className="h-1.5 w-6 rounded-full bg-brand-magenta" />
            <span className="h-1.5 w-3 rounded-full bg-border-strong" />
            <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
          </div>
        </div>

        <div className="border-t border-border-subtle pt-2.5">
          <p className="font-display text-xs font-extrabold text-ink">
            Interface Typography
          </p>
          <p className="mt-0.5 font-mono text-[9px] text-muted">
            The voice of content
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'card-grid',
    num: '05',
    category: 'Spatial Grid',
    title: '8pt Spatial Grid & Layout',
    subtitle: 'Responsive Cadence & Columns',
    route: '/design-guide',
    baseRotate: 11,
    baseX: 110,
    baseY: 14,
    bgClass: 'bg-[#18392B] border-[#0E241B] text-white',
    textClass: 'text-white',
    badgeClass: 'bg-white/15 text-white border-white/20',
    icon: GridIcon,
    renderVisual: () => (
      <div className="relative h-full w-full overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-emerald-200">
            05 · Grid
          </span>
          <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[8.5px] font-bold text-white">
            8pt Cadence
          </span>
        </div>

        {/* 8pt grid wireframe overlay */}
        <div className="my-auto flex flex-col items-center justify-center py-2">
          <div className="grid grid-cols-4 gap-1 p-2 rounded-lg border border-white/30 bg-black/20 w-24">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-6 rounded-xs bg-white/25 border border-white/20 transition-colors hover:bg-emerald-300"
              />
            ))}
          </div>
          <span className="mt-2 font-mono text-[9px] font-bold text-emerald-200">
            Margins · Padding · Gutter
          </span>
        </div>

        <div className="border-t border-white/20 pt-2.5">
          <p className="font-display text-xs font-extrabold text-white">
            Spatial Order &amp; Rhythm
          </p>
          <p className="mt-0.5 font-mono text-[9px] text-emerald-200/80">
            Consistency across screens
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'card-figma',
    num: '06',
    category: 'Figma Tools',
    title: 'Figma Interface Studio',
    subtitle: 'Auto Layout & Components',
    route: '/figma',
    baseRotate: 18,
    baseX: 185,
    baseY: 32,
    bgClass: 'bg-[#9E1148] border-[#7A0B36] text-white',
    textClass: 'text-white',
    badgeClass: 'bg-white/20 text-white border-white/20',
    icon: Layers,
    renderVisual: () => (
      <div className="relative h-full w-full overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-white/90">
            06 · Figma
          </span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[8.5px] font-bold text-white">
            Auto Layout
          </span>
        </div>

        {/* Layered UI frame vector simulation */}
        <div className="my-auto flex flex-col items-center justify-center py-2">
          <div className="relative h-20 w-24">
            <div className="absolute inset-0 rounded-xl border border-white/40 bg-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="h-1.5 w-6 rounded-full bg-white" />
                <span className="h-1.5 w-3 rounded-full bg-white/60" />
              </div>
              <div className="rounded-md bg-white/20 p-1 flex items-center justify-between">
                <span className="font-mono text-[7px] text-white">Button CTA</span>
                <span className="h-2 w-2 rounded-full bg-white" />
              </div>
            </div>
          </div>
          <span className="mt-2 font-mono text-[9px] font-bold text-white/90">
            Frame · Hug · Fill
          </span>
        </div>

        <div className="border-t border-white/20 pt-2.5">
          <p className="font-display text-xs font-extrabold text-white">
            Figma Design System
          </p>
          <p className="mt-0.5 font-mono text-[9px] text-white/80">
            Reusable components
          </p>
        </div>
      </div>
    ),
  },
];

export function HeroShowcaseFan() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);
    setTilt({
      x: Math.max(-1, Math.min(1, normX)) * 5,
      y: Math.max(-1, Math.min(1, normY)) * -3,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHoveredCardId(null);
  };

  const activeCard = SHOWCASE_CARDS.find((c) => c.id === hoveredCardId);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-5xl mx-auto pt-6 pb-2 select-none"
    >
      {/* 1. Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8 px-2">
        <button
          type="button"
          onClick={() => {
            setSelectedFilter('all');
            setHoveredCardId(null);
          }}
          className={`rounded-full px-3 py-1 text-xs font-display font-semibold transition-colors cursor-pointer ${
            selectedFilter === 'all'
              ? 'bg-dark text-white'
              : 'bg-elevated border border-border-subtle text-muted hover:text-ink hover:border-border-strong'
          }`}
        >
          All Showcase
        </button>
        {SHOWCASE_CARDS.map((card) => {
          const isSelected = selectedFilter === card.id || hoveredCardId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                setSelectedFilter(card.id);
                setHoveredCardId(card.id);
              }}
              onMouseEnter={() => setHoveredCardId(card.id)}
              className={`rounded-full px-2.5 sm:px-3 py-1 text-xs font-display font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-brand-magenta text-white'
                  : 'bg-elevated border border-border-subtle text-muted hover:text-ink hover:border-border-strong'
              }`}
            >
              {card.num} · {card.category}
            </button>
          );
        })}
      </div>

      {/* 2. 3D Fanned Card Deck Arena */}
      <div
        className="relative mx-auto flex items-end justify-center min-h-[300px] sm:min-h-[400px] overflow-visible perspective-[1200px] scale-[0.78] sm:scale-100 origin-bottom"
        style={{
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {SHOWCASE_CARDS.map((card, idx) => {
          const isHovered = hoveredCardId === card.id;
          const isFilterActive = selectedFilter === 'all' || selectedFilter === card.id;
          
          let targetRotate = card.baseRotate;
          let targetY = card.baseY;
          let targetX = card.baseX;
          let targetScale = 1;
          let zIndex = idx + 1;

          if (isHovered) {
            targetRotate = card.baseRotate * 0.2;
            targetY = card.baseY - 42;
            targetScale = 1.09;
            zIndex = 40;
          } else if (hoveredCardId && !isHovered) {
            const isLeft = card.baseX < (activeCard?.baseX ?? 0);
            targetX += isLeft ? -15 : 15;
            targetScale = 0.96;
            zIndex = idx < (SHOWCASE_CARDS.findIndex((c) => c.id === hoveredCardId)) ? idx : idx - 1;
          }

          if (selectedFilter !== 'all' && selectedFilter !== card.id) {
            targetScale = 0.92;
          }

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 80, rotate: card.baseRotate * 1.5 }}
              animate={{
                opacity: isFilterActive ? 1 : 0.45,
                x: targetX,
                y: targetY,
                rotate: targetRotate,
                scale: targetScale,
              }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 22,
                mass: 0.8,
              }}
              style={{
                zIndex,
                position: 'absolute',
                bottom: 0,
              }}
              onMouseEnter={() => setHoveredCardId(card.id)}
              className="origin-bottom cursor-pointer group"
            >
              <Link
                to={card.route}
                className="block no-underline outline-none"
                aria-label={`${card.category}: ${card.title} - ${card.subtitle}`}
              >
                <div
                  className={`w-[170px] sm:w-[200px] h-[250px] sm:h-[290px] rounded-2xl sm:rounded-3xl border shadow-xs transition-colors duration-200 ${
                    card.bgClass
                  } ${
                    isHovered
                      ? 'ring-2 ring-brand-magenta/40'
                      : ''
                  }`}
                >
                  {card.renderVisual()}
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* 3. Interactive Active Card Tooltip / Context Strip */}
      <div className="relative mt-6 min-h-[50px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {activeCard ? (
            <motion.div
              key={activeCard.id}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 rounded-full border border-border-strong bg-elevated px-5 py-2 shadow-xs"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-magenta font-mono text-[10px] font-bold text-white">
                {activeCard.num}
              </span>
              <div className="flex items-center gap-2">
                <strong className="font-display text-xs font-bold text-ink">
                  {activeCard.title}
                </strong>
                <span className="text-border-strong" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-muted">
                  {activeCard.subtitle}
                </span>
              </div>
              <Link
                to={activeCard.route}
                className="inline-flex items-center gap-1 rounded-full bg-dark px-3 py-1 font-display text-[11px] font-semibold text-white no-underline transition-colors hover:bg-brand-magenta"
              >
                <span>Open</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </Link>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-display text-xs text-muted flex items-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta animate-ping" />
              Hover or click any card in the fan to explore modules &amp; design principles
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
