import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FlaskConical,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { LearningPathStep } from '../components/learning/LearningPathStep';
import { CHAPTERS } from '../content/modules';
import { useLearningStore } from '../stores/learningStore';

export function LearningHub() {
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const currentChapterId = useLearningStore((s) => s.currentChapterId);

  const phase01 = CHAPTERS.filter((c) => c.phase === 'phase-01');
  const phase02 = CHAPTERS.filter((c) => c.phase === 'phase-02');

  const nextChapter =
    CHAPTERS.find((c) => c.id === currentChapterId) ??
    CHAPTERS.find((c) => !completedChapters.includes(c.id)) ??
    CHAPTERS[0];

  const completionPct = Math.round(
    (completedChapters.length / Math.max(CHAPTERS.length, 1)) * 100
  );

  return (
    <PageContainer>
      {/* 1. CLEAN MINIMALIST LEARNING HEADER (MATCHES PAGE CANVAS) */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8 lg:pt-14 lg:pb-10 border-b border-border-subtle">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h1 className="font-poppins text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              Learning Path
            </h1>

            <p className="mt-2.5 font-sans text-sm sm:text-[15px] leading-[1.6] text-ink/75">
              Seven clear steps from visual fundamentals to building real interfaces in Figma.
            </p>

            {/* Simple Domain Jump Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href="#domain-foundation"
                className="rounded-full bg-surface px-4 py-1.5 font-display text-xs font-semibold text-ink no-underline hover:bg-dark hover:text-white transition-colors"
              >
                Visual Foundations
              </a>
              <a
                href="#domain-engineering"
                className="rounded-full bg-surface px-4 py-1.5 font-display text-xs font-semibold text-ink no-underline hover:bg-dark hover:text-white transition-colors"
              >
                Interface Engineering
              </a>
            </div>
          </div>

          {/* Quiet Progress + Single Primary CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:pb-0.5">
            <div className="min-w-[170px]">
              <div className="flex items-center justify-between text-xs font-medium text-muted mb-1.5">
                <span>Progress</span>
                <span className="font-semibold text-ink tabular-nums">
                  {completedChapters.length}/{CHAPTERS.length}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                <div
                  className="h-full rounded-full bg-brand-magenta transition-[width] duration-300"
                  style={{ width: `${Math.max(completionPct, 4)}%` }}
                />
              </div>
            </div>

            <Link
              to={`/learn/${nextChapter.id}`}
              className="btn-press inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-dark px-5 py-2.5 font-display text-xs sm:text-sm font-semibold text-white no-underline hover:bg-brand-magenta transition-colors"
            >
              <span>
                {completionPct === 0
                  ? 'Start Module 01'
                  : `Continue M${nextChapter.number}`}
              </span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TWO-DOMAIN LEARNING PATH */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* DOMAIN 01: LEARNING PATH / 01 FOUNDATION */}
        <section id="domain-foundation" aria-labelledby="domain-01-heading">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-5">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-brand-magenta">
                <span>LEARNING PATH / 01 FOUNDATION</span>
                <span className="text-border-strong">·</span>
                <span className="text-muted">M01–M05</span>
              </div>
              <h2
                id="domain-01-heading"
                className="mt-1.5 font-poppins text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink"
              >
                Visual Foundations
              </h2>
              <p className="mt-2 font-sans text-sm leading-[1.65] text-muted-surface">
                Learn how to see, understand, and organize visual information before designing.
              </p>
            </div>

            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-ink no-underline hover:text-brand-magenta transition-colors shrink-0"
            >
              <Compass size={14} aria-hidden="true" />
              <span>See Visual Breakdowns in Explore</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {phase01.map((chapter, idx) => (
              <LearningPathStep
                key={chapter.id}
                chapter={chapter}
                stepNumber={idx + 1}
                completed={completedChapters.includes(chapter.id)}
                isCurrent={nextChapter.id === chapter.id}
              />
            ))}

            {/* Domain 01 Synthesis Bridge Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-surface p-6">
              <div>
                <span className="font-mono text-[10px] font-bold text-brand-magenta">
                  FOUNDATIONS RULEBOOK
                </span>
                <h3 className="mt-2 font-poppins text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink">
                  Color, Type &amp; 8pt Cadence Reference
                </h3>
                <p className="mt-2 font-sans text-[13px] leading-[1.65] text-muted-surface">
                  Want the distilled mathematical rules behind Modules 01–05 in one place? Jump into Principles Library or test them live in Playground.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  to="/principles"
                  className="inline-flex items-center justify-between rounded-xl border border-border-strong bg-elevated px-4 py-2.5 font-display text-xs font-semibold text-ink no-underline hover:border-brand-magenta hover:text-brand-magenta transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles size={14} aria-hidden="true" />
                    Open Principles Library
                  </span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <Link
                  to="/playground"
                  className="inline-flex items-center justify-between rounded-xl bg-dark px-4 py-2.5 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <FlaskConical size={14} aria-hidden="true" />
                    Practice in Playground
                  </span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* DOMAIN 02: LEARNING PATH / 02 INTERFACE ENGINEERING */}
        <section id="domain-engineering" aria-labelledby="domain-02-heading">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-5">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-brand-magenta">
                <span>LEARNING PATH / 02 ENGINEERING</span>
                <span className="text-border-strong">·</span>
                <span className="text-muted">M06–M07</span>
              </div>
              <h2
                id="domain-02-heading"
                className="mt-1.5 font-poppins text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink"
              >
                Interface Engineering
              </h2>
              <p className="mt-2 font-sans text-sm leading-[1.65] text-muted-surface">
                Translate visual foundations into Figma frames, responsive Auto Layout mechanics, and reusable component systems.
              </p>
            </div>

            <Link
              to="/figma"
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-ink no-underline hover:text-brand-magenta transition-colors shrink-0"
            >
              <Layers size={14} aria-hidden="true" />
              <span>Launch Hands-On Workshop</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {phase02.map((chapter, idx) => (
              <LearningPathStep
                key={chapter.id}
                chapter={chapter}
                stepNumber={phase01.length + idx + 1}
                completed={completedChapters.includes(chapter.id)}
                isCurrent={nextChapter.id === chapter.id}
              />
            ))}

            {/* Next Step: Apply Knowledge in Workshop & Playground */}
            <div className="flex flex-col justify-between rounded-3xl border border-brand-magenta/30 bg-[#EEECFF]/55 p-6">
              <div>
                <span className="font-mono text-[10px] font-bold text-[#4929D6]">
                  PATH COMPLETION · PRACTICE
                </span>
                <h3 className="mt-2 font-poppins text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink">
                  Put Your Knowledge Into Motion
                </h3>
                <p className="mt-2 font-sans text-[13px] leading-[1.65] text-muted-surface">
                  Once you finish M06–M07, move into the interactive Workshop to assemble a real hero section, or experiment freely in Playground.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  to="/figma"
                  className="inline-flex items-center justify-between rounded-xl bg-dark px-4 py-2.5 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers size={14} aria-hidden="true" />
                    Enter Figma Workshop
                  </span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <Link
                  to="/lab"
                  className="inline-flex items-center justify-between rounded-xl border border-border-strong bg-elevated px-4 py-2.5 font-display text-xs font-semibold text-ink no-underline hover:border-brand-magenta hover:text-brand-magenta transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <FlaskConical size={14} aria-hidden="true" />
                    Experiment in Playground
                  </span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
