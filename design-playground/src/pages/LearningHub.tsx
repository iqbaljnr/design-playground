import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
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
      {/* 1. EDITORIAL LEARNING PATH HEADER */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-1 text-xs font-semibold text-ink shadow-2xs">
                <BookOpen size={13} className="text-brand-magenta" aria-hidden="true" />
                <span className="font-mono">02 — LEARN</span>
                <span className="text-border-strong" aria-hidden="true">·</span>
                <span className="text-muted">Understand · Build knowledge</span>
              </div>

              <h1 className="mt-4 font-poppins text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.09] tracking-[-0.032em] text-ink">
                A curated learning path from seeing to structuring.
              </h1>

              <p className="mt-3.5 font-sans text-sm sm:text-[15px] leading-[1.68] text-muted-surface max-w-xl">
                Seven connected steps organized into two progressive domains — starting with how human eyes read visual order, then translating that craft into responsive Figma systems.
              </p>

              {/* Quick Domain Jump Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <a
                  href="#domain-foundation"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-3.5 py-1.5 font-mono text-xs font-semibold text-ink no-underline hover:border-brand-magenta hover:text-brand-magenta transition-colors"
                >
                  <span>01 / Visual Foundations</span>
                  <span className="text-muted">M01–M05</span>
                </a>
                <a
                  href="#domain-engineering"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-3.5 py-1.5 font-mono text-xs font-semibold text-ink no-underline hover:border-brand-magenta hover:text-brand-magenta transition-colors"
                >
                  <span>02 / Interface Engineering</span>
                  <span className="text-muted">M06–M07</span>
                </a>
              </div>
            </div>

            {/* Minimal Progression Passport Card */}
            <div className="w-full lg:max-w-sm rounded-3xl border border-border-subtle bg-elevated p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-brand-magenta">
                  PATH PROGRESSION
                </span>
                <span className="font-mono text-xs font-bold text-ink tabular-nums">
                  {completedChapters.length} / {CHAPTERS.length} Milestones
                </span>
              </div>

              {/* 7-Step Connected Milestone Bar */}
              <div className="grid grid-cols-7 gap-1.5" aria-label="7-step learning path progress">
                {CHAPTERS.map((ch) => {
                  const isDone = completedChapters.includes(ch.id);
                  const isCurr = nextChapter.id === ch.id;
                  return (
                    <Link
                      key={ch.id}
                      to={`/learn/${ch.id}`}
                      title={`M${ch.number}: ${ch.title}`}
                      className={`h-2.5 rounded-full transition-colors ${
                        isDone
                          ? 'bg-emerald-500'
                          : isCurr
                          ? 'bg-brand-magenta'
                          : 'bg-surface border border-border-subtle hover:border-brand-magenta'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-muted block">
                    {completedChapters.length === CHAPTERS.length
                      ? 'ALL MILESTONES COMPLETED'
                      : `NEXT STEP · M${nextChapter.number}`}
                  </span>
                  <p className="font-display text-sm font-bold text-ink truncate">
                    {nextChapter.title}
                  </p>
                </div>
                <Link
                  to={`/learn/${nextChapter.id}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-dark px-4 py-2 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta transition-colors"
                >
                  <span>{completionPct === 0 ? 'Start Path' : 'Continue'}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWO-DOMAIN LEARNING PATH */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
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
