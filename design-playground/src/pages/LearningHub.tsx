import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FlaskConical,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { ChapterCard } from '../components/learning/ChapterCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CHAPTERS } from '../content/modules';
import { useLearningStore } from '../stores/learningStore';

export function LearningHub() {
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const currentChapterId = useLearningStore((s) => s.currentChapterId);

  const phase01 = CHAPTERS.filter((c) => c.phase === 'phase-01');
  const phase02 = CHAPTERS.filter((c) => c.phase === 'phase-02');

  return (
    <PageContainer>
      {/* 1. MINIMALIST EDITORIAL HERO */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3 py-0.5 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" aria-hidden="true" />
              <span className="font-display text-xs font-bold text-ink">Curriculum</span>
              <span className="text-border-strong" aria-hidden="true">/</span>
              <span className="font-mono text-xs text-muted">07 Modules</span>
            </div>

            <h1 className="font-editorial-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] text-ink">
              Design Learning Modules
            </h1>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted font-normal max-w-2xl">
              A clear, visual-first journey created for beginners. Master design thinking,
              color harmonies, typography modular scales, and Figma interfaces with zero fluff.
            </p>
          </div>
        </div>
      </section>

      {/* 2. MODULE CATALOG (NO CLUTTERED DASHBOARDS) */}
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* PHASE 01: VISUAL FOUNDATIONS */}
        <section aria-labelledby="phase-01-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <span className="font-mono text-xs font-bold text-brand-magenta">Part 01</span>
              <h2 id="phase-01-heading" className="mt-1 font-display text-2xl font-bold text-ink">
                Visual Foundations (Modules 01 – 05)
              </h2>
            </div>
            <p className="text-xs font-medium text-muted">
              Core design theory, color harmonies, typography &amp; 8pt spatial cadence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {phase01.map((chapter) => (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                completed={completedChapters.includes(chapter.id)}
                isCurrent={currentChapterId === chapter.id}
              />
            ))}
          </div>
        </section>

        {/* PHASE 02: FIGMA ESSENTIALS & DIGITAL UI */}
        <section aria-labelledby="phase-02-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <span className="font-mono text-xs font-bold text-brand-magenta">Part 02</span>
              <h2 id="phase-02-heading" className="mt-1 font-display text-2xl font-bold text-ink">
                Digital Interface &amp; Figma (Modules 06 – 07)
              </h2>
            </div>
            <Link
              to="/figma"
              className="inline-flex items-center gap-1 font-display text-xs font-semibold text-brand-magenta hover:underline"
            >
              <span>Explore Interactive Figma Guide</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {phase02.map((chapter) => (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                completed={completedChapters.includes(chapter.id)}
                isCurrent={currentChapterId === chapter.id}
              />
            ))}

            {/* Extra Practice & Tools Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6">
              <div>
                <Badge tone="outline">Interactive Tools</Badge>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  Design Lab &amp; Figma Guide
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Test contrast ratios, explore Swiss editorial typography specimens, and build components live in the sandbox.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <Button to="/figma" variant="secondary" size="sm">
                  <Layers size={14} aria-hidden="true" />
                  <span>Open Figma Guide</span>
                </Button>
                <Button to="/lab" variant="cobalt" size="sm">
                  <FlaskConical size={14} aria-hidden="true" />
                  <span>Open Design Lab</span>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 3 CORE PRINCIPLES BANNER */}
        <section
          aria-label="3 Core Principles"
          className="rounded-2xl border border-border-subtle bg-elevated p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold text-brand-magenta">Core Foundation</span>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                3 Core Principles: Color, Typography &amp; Grid
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                Need a quick reference for WCAG contrast math, modular scale ratios, or 8pt spatial systems?
                Read the dedicated 3 Core Principles Guide written in English.
              </p>
            </div>

            <Link
              to="/design-guide"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-dark px-5 py-2.5 font-display text-xs font-semibold text-white no-underline transition-colors hover:bg-brand-magenta"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Explore Design Guide</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
