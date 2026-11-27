import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Grid,
  Layers,
  Palette,
  Sliders,
  Type,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { TypographyLab } from '../components/interactive/TypographyLab';
import { ColorLab } from '../components/interactive/ColorLab';
import { CompositionLab } from '../components/interactive/CompositionLab';
import { GridLab } from '../components/interactive/GridLab';
import { useLearningStore } from '../stores/learningStore';

type LabToolId = 'typography' | 'color' | 'grid' | 'composition';

const PLAYGROUND_EXPERIMENTS: Array<{
  id: LabToolId;
  num: string;
  title: string;
  desc: string;
  interactionHint: string;
  whyItWorks: string;
  icon: typeof Type;
}> = [
  {
    id: 'typography',
    num: '01',
    title: 'Type Playground',
    desc: 'Manipulate font size, weight, line-height, and hierarchy.',
    interactionHint: 'Slide scale & tracking live',
    whyItWorks:
      'Strong size contrast and tight display tracking tell the eye where to land before reading a single sentence.',
    icon: Type,
  },
  {
    id: 'color',
    num: '02',
    title: 'Color Playground',
    desc: 'Explore harmony, contrast, and color proportions.',
    interactionHint: 'Test 60-30-10 & WCAG 4.5:1',
    whyItWorks:
      'Color hierarchy depends on luminance contrast first, hue second—keeping 60% calm ground lets your 10% accent lead.',
    icon: Palette,
  },
  {
    id: 'grid',
    num: '03',
    title: 'Grid Playground',
    desc: 'Experiment with columns, gutters, margins, and alignment.',
    interactionHint: 'Toggle Dense vs. Airy spacing',
    whyItWorks:
      'Consistent gutters and outer padding turn independent cards into an intentional, breathable system.',
    icon: Grid,
  },
  {
    id: 'composition',
    num: '04',
    title: 'Composition Playground',
    desc: 'Arrange shapes and discover visual balance.',
    interactionHint: 'Drag objects directly on canvas',
    whyItWorks:
      'Visual weight combines size, darkness, and placement—moving one shape across the axis shifts the entire tension.',
    icon: Layers,
  },
];

export function DesignLab() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTool = searchParams.get('tool');
  const activeTool: LabToolId =
    rawTool === 'color' || rawTool === 'composition' || rawTool === 'grid'
      ? rawTool
      : 'typography';

  const recordLabVisit = useLearningStore((s) => s.recordLabVisit);
  const labVisits = useLearningStore((s) => s.labVisits);

  useEffect(() => {
    recordLabVisit(activeTool);
  }, [activeTool, recordLabVisit]);

  const selectTool = (id: LabToolId) => {
    setSearchParams({ tool: id });
  };

  const currentMeta = PLAYGROUND_EXPERIMENTS.find((item) => item.id === activeTool)!;

  return (
    <PageContainer>
      {/* 1. 03 — PLAYGROUND HEADER */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-1 text-xs font-semibold text-ink shadow-2xs">
                <Sliders size={13} className="text-brand-magenta" aria-hidden="true" />
                <span className="font-mono">03 — PLAYGROUND</span>
                <span className="text-border-strong" aria-hidden="true">·</span>
                <span className="text-muted">Experiment · Manipulate · Discover</span>
              </div>

              <h1 className="mt-4 font-poppins text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.09] tracking-[-0.032em] text-ink">
                Touch design decisions live.
              </h1>

              <p className="mt-3.5 font-sans text-sm sm:text-[15px] leading-[1.68] text-muted-surface max-w-xl">
                No Figma setup needed. Slide, drag, toggle spacing, and swap colors directly to feel why hierarchy, contrast, and visual balance work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-border-strong bg-elevated px-3.5 py-1.5 font-mono text-xs font-semibold text-ink tabular-nums">
                EXPERIMENTS TRIED: {labVisits.length}/4
              </span>
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-3.5 py-1.5 font-display text-xs font-semibold text-ink no-underline hover:border-brand-magenta hover:text-brand-magenta transition-colors"
              >
                <Compass size={13} aria-hidden="true" />
                <span>Need a spark? Open Explore</span>
              </Link>
            </div>
          </div>

          {/* 4 Signature Playground Experiment Cards */}
          <div
            role="tablist"
            aria-label="Design Playground Mini-Experiments"
            className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PLAYGROUND_EXPERIMENTS.map((exp) => {
              const Icon = exp.icon;
              const isSelected = activeTool === exp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectTool(exp.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-dark bg-dark text-white shadow-sm'
                      : 'border-border-subtle bg-elevated text-ink hover:border-brand-magenta'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          isSelected ? 'text-[#A896FF]' : 'text-brand-magenta'
                        }`}
                      >
                        {exp.num} · EXPERIMENT
                      </span>
                      <Icon
                        size={16}
                        aria-hidden="true"
                        className={isSelected ? 'text-white' : 'text-muted group-hover:text-brand-magenta'}
                      />
                    </div>
                    <h2 className="mt-2.5 font-display text-base font-bold tracking-tight">
                      {exp.title}
                    </h2>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isSelected ? 'text-white/75' : 'text-muted-surface'
                      }`}
                    >
                      {exp.desc}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-current/10 flex items-center justify-between font-mono text-[10px]">
                    <span className={isSelected ? 'text-white/85' : 'text-muted'}>
                      {exp.interactionHint}
                    </span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ACTIVE PLAYGROUND WORKBENCH */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-elevated px-5 py-4">
          <div>
            <span className="font-mono text-[10px] font-bold text-brand-magenta block">
              WHY THIS EXPERIMENT MATTERS
            </span>
            <p className="mt-0.5 text-xs sm:text-sm text-ink leading-relaxed">
              {currentMeta.whyItWorks}
            </p>
          </div>
          <Link
            to="/figma"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 font-display text-xs font-semibold text-ink no-underline hover:border-dark"
          >
            <span>Apply in Workshop</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div role="tabpanel" aria-label={currentMeta.title}>
          {activeTool === 'typography' && <TypographyLab />}
          {activeTool === 'color' && <ColorLab />}
          {activeTool === 'grid' && <GridLab />}
          {activeTool === 'composition' && <CompositionLab />}
        </div>
      </section>
    </PageContainer>
  );
}
