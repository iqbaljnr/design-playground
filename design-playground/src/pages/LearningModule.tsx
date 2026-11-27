import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Layers,
  Library,
  Sliders,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { ChapterHeader } from '../components/learning/ChapterHeader';
import { ContentSection } from '../components/learning/ContentSection';
import { LearningNavigation } from '../components/learning/LearningNavigation';
import {
  ColorSwitchboardDemo,
  CommunicationCompareDemo,
  ElementsBeforeAfterDemo,
  LayoutGridSwitchboardDemo,
  PrinciplesBeforeAfterDemo,
  SwissEditorialGallery,
  TypographySwitchboardDemo,
} from '../components/interactive/ChapterDemos';
import { FigmaWorkspaceTour } from '../components/interactive/FigmaWorkspaceTour';
import { MiniFigmaExercise } from '../components/interactive/MiniFigmaExercise';
import { HighlightText } from '../components/ui/HighlightText';
import { getAdjacentChapters, getChapterById } from '../content/modules';
import { useLearningStore } from '../stores/learningStore';

const CHAPTER_CONNECTIONS: Record<
  string,
  {
    principleLabel: string;
    principleTo: string;
    playgroundLabel: string;
    playgroundTo: string;
    workshopLabel: string;
    workshopTo: string;
  }
> = {
  'chapter-01': {
    principleLabel: 'Visual Hierarchy & Clarity',
    principleTo: '/principles?tab=all',
    playgroundLabel: 'Composition Playground',
    playgroundTo: '/playground?tool=composition',
    workshopLabel: 'Workshop 01: First Interface',
    workshopTo: '/workshop',
  },
  'chapter-02': {
    principleLabel: 'Spatial Anatomy & Elements',
    principleTo: '/principles?tab=grid',
    playgroundLabel: 'Composition Playground',
    playgroundTo: '/playground?tool=composition',
    workshopLabel: 'Station 01: Core Tools',
    workshopTo: '/workshop',
  },
  'chapter-03': {
    principleLabel: 'Contrast, Balance & Grid Rules',
    principleTo: '/principles?tab=grid',
    playgroundLabel: 'Composition Playground',
    playgroundTo: '/playground?tool=composition',
    workshopLabel: 'Workshop 03: Swiss Poster',
    workshopTo: '/workshop',
  },
  'chapter-04': {
    principleLabel: 'Color 60-30-10 & Type Scale',
    principleTo: '/principles?tab=color',
    playgroundLabel: 'Type & Color Playgrounds',
    playgroundTo: '/playground?tool=color',
    workshopLabel: 'Station 04: Design Tokens',
    workshopTo: '/workshop',
  },
  'chapter-05': {
    principleLabel: '12-Col Grid & 8pt Cadence',
    principleTo: '/principles?tab=grid',
    playgroundLabel: 'Grid Playground',
    playgroundTo: '/playground?tool=grid',
    workshopLabel: 'Workshop 01: Grid Skeleton',
    workshopTo: '/workshop',
  },
  'chapter-06': {
    principleLabel: 'Spatial Systems Reference',
    principleTo: '/principles?tab=grid',
    playgroundLabel: 'Grid Playground',
    playgroundTo: '/playground?tool=grid',
    workshopLabel: 'Station 02: Frames & Props',
    workshopTo: '/workshop',
  },
  'chapter-07': {
    principleLabel: 'UI Tokens & Typography Rules',
    principleTo: '/principles?tab=typography',
    playgroundLabel: 'Type Playground',
    playgroundTo: '/playground?tool=typography',
    workshopLabel: 'Station 03–06: Auto Layout & Build',
    workshopTo: '/workshop',
  },
};

export function LearningModule() {
  const { chapterId = 'chapter-01' } = useParams();
  const location = useLocation();
  const chapter = getChapterById(chapterId);

  const completedChapters = useLearningStore((s) => s.completedChapters);
  const setCurrentChapter = useLearningStore((s) => s.setCurrentChapter);
  const toggleChapterComplete = useLearningStore((s) => s.toggleChapterComplete);
  const chapterMiniChecks = useLearningStore((s) => s.chapterMiniChecks);
  const recordMiniCheckAnswer = useLearningStore((s) => s.recordMiniCheckAnswer);

  const [activeTopicIdx, setActiveTopicIdx] = useState(0);

  useEffect(() => {
    if (chapter) {
      setCurrentChapter(chapter.id);

      const hashId = location.hash.replace('#', '');
      const hashIdx = chapter.topics.findIndex((t) => t.id === hashId);
      setActiveTopicIdx(hashIdx >= 0 ? hashIdx : 0);

      if (!hashId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  }, [chapter, location.hash, setCurrentChapter]);

  if (!chapter) {
    return (
      <PageContainer>
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold text-ink">
            Module Not Found
          </h1>
          <p className="mt-3 text-muted">
            We could not find that workshop module. Let us head back to the hub.
          </p>
          <div className="mt-6">
            <Link
              to="/hub"
              className="inline-flex items-center gap-2 rounded-xl bg-dark px-5 py-2.5 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta transition-colors"
            >
              <span>Back to Modules</span>
            </Link>
          </div>
        </div>
      </PageContainer>
    );
  }

  const isCompleted = completedChapters.includes(chapter.id);
  const { prev, next } = getAdjacentChapters(chapter.id);
  const savedAnswers = chapterMiniChecks[chapter.id] ?? {};

  const safeTopicIdx = Math.min(activeTopicIdx, chapter.topics.length - 1);
  const currentTopic = chapter.topics[safeTopicIdx] ?? chapter.topics[0];
  const isFirstTopic = safeTopicIdx === 0;
  const isLastTopic = safeTopicIdx >= chapter.topics.length - 1;

  const renderInteractiveDemo = () => {
    switch (chapter.interactiveDemo) {
      case 'communication-compare':
        return <CommunicationCompareDemo />;
      case 'elements-explorer':
        return <ElementsBeforeAfterDemo />;
      case 'principles-before-after':
        return <PrinciplesBeforeAfterDemo />;
      case 'typography-and-color':
        return (
          <div className="space-y-8">
            <TypographySwitchboardDemo />
            <ColorSwitchboardDemo />
          </div>
        );
      case 'layout-and-swiss':
        return (
          <div className="space-y-8">
            <SwissEditorialGallery />
            <LayoutGridSwitchboardDemo />
          </div>
        );
      case 'figma-essentials-tour':
        return <FigmaWorkspaceTour />;
      case 'figma-interface-mini':
        return <MiniFigmaExercise />;
      default:
        return null;
    }
  };

  return (
    <PageContainer>
      {/* 1. ZEN EDITORIAL CHAPTER HEADER */}
      <ChapterHeader
        chapter={chapter}
        isCompleted={isCompleted}
        onToggleComplete={() => toggleChapterComplete(chapter.id)}
      />

      <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6">
        {/* 2. CORE CONCEPT & HELPFUL VOCABULARY */}
        <section aria-label="Core concept overview" className="space-y-4">
          <div className="rounded-2xl border border-border-subtle bg-elevated p-6 sm:p-7">
            <span className="font-mono text-xs font-bold text-brand-magenta">
              The Big Idea
            </span>
            <p className="mt-2 font-display text-base sm:text-lg leading-relaxed text-ink font-medium">
              <HighlightText text={chapter.introduction} variant="soft" />
            </p>
          </div>

          {chapter.terminology.length > 0 && (
            <div>
              <span className="mb-3 block font-mono text-xs font-bold text-muted">
                Key Terms To Know
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {chapter.terminology.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-border-subtle bg-elevated p-4 transition-colors hover:border-border-strong"
                  >
                    <strong className="block font-display text-sm font-bold text-ink">
                      {item.term}
                    </strong>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">
                      <HighlightText text={item.definition} variant="soft" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 3. STEP-BY-STEP VISUAL LESSONS */}
        <section aria-label="Visual lessons" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <span className="font-mono text-xs font-bold text-brand-magenta">
                Lessons
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                Step-by-Step Guide
              </h2>
            </div>
            <span className="font-mono text-xs text-muted">
              Lesson {safeTopicIdx + 1} of {chapter.topics.length}
            </span>
          </div>

          {/* Lesson Selector Tabs */}
          <div
            role="tablist"
            aria-label="Module lessons"
            className="flex flex-wrap gap-2"
          >
            {chapter.topics.map((topic, idx) => {
              const selected = idx === safeTopicIdx;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTopicIdx(idx)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'border-dark bg-dark text-white'
                      : 'border-border-subtle bg-elevated text-muted hover:border-border-strong hover:text-ink'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-75">
                    {topic.number}
                  </span>
                  <span>{topic.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Lesson Component */}
          <ContentSection
            topic={currentTopic}
            stepLabel={`Lesson ${safeTopicIdx + 1} of ${chapter.topics.length}`}
          />

          {/* Lesson Stepper Controls */}
          <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface px-4 py-3">
            <button
              type="button"
              disabled={isFirstTopic}
              onClick={() => setActiveTopicIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-elevated px-3.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:border-dark cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>Previous</span>
            </button>

            <span className="font-mono text-xs font-medium text-muted tabular-nums">
              {safeTopicIdx + 1} / {chapter.topics.length}
            </span>

            {isLastTopic ? (
              <a
                href="#interactive-playground"
                className="inline-flex items-center gap-1.5 rounded-lg bg-dark px-4 py-1.5 font-display text-xs font-semibold text-white no-underline transition-colors hover:bg-brand-magenta"
              >
                <span>Jump to Playground</span>
                <ArrowRight size={13} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setActiveTopicIdx((i) =>
                    Math.min(chapter.topics.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-dark px-4 py-1.5 font-display text-xs font-semibold text-white transition-colors hover:bg-brand-magenta cursor-pointer"
              >
                <span>Next Lesson</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        {/* 4. INTERACTIVE PLAYGROUND (CENTERPIECE) */}
        <section
          id="interactive-playground"
          aria-label={chapter.interactiveTitle}
          className="scroll-mt-24 space-y-5 rounded-2xl border border-border-subtle bg-elevated p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <span className="font-mono text-xs font-bold text-brand-magenta">
                Hands-on Playground
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                {chapter.interactiveTitle}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-muted font-normal max-w-xl">
                <HighlightText text={chapter.interactiveInstructions} variant="soft" />
              </p>
            </div>
            {chapter.linkedLabTool && (
              <Link
                to={`/lab?tool=${chapter.linkedLabTool}`}
                className="font-display text-xs font-semibold text-brand-magenta hover:underline"
              >
                Open in Design Lab &rarr;
              </Link>
            )}
          </div>

          <div className="pt-2">
            {renderInteractiveDemo()}
          </div>
        </section>

        {/* 5. 3 KEY TAKEAWAYS */}
        <section
          aria-label="Key Takeaways"
          className="rounded-2xl border border-dark bg-dark p-6 sm:p-8 text-white"
        >
          <div className="flex items-center gap-2">
            <Sparkles size={15} aria-hidden="true" className="text-brand-orange" />
            <span className="font-mono text-xs font-bold text-brand-orange">
              Key Takeaways
            </span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">
            3 Core Rules to Remember
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {chapter.keyTakeaways.map((point, index) => (
              <div
                key={index}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <span className="font-mono text-xs font-bold text-brand-orange">
                  0{index + 1}
                </span>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-neutral-200 font-normal">
                  <HighlightText text={point} variant="dark" />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. QUICK KNOWLEDGE CHECK */}
        <section
          aria-label="Knowledge check"
          className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <span className="font-mono text-xs font-bold text-brand-magenta">
                Knowledge Check
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                Test Your Understanding
              </h2>
            </div>
            <p className="text-xs text-muted">
              Select the best answer to check your intuition.
            </p>
          </div>

          <div className="space-y-6">
            {chapter.miniChecks.map((check, qIdx) => {
              const chosen = savedAnswers[check.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === check.correctIndex;

              return (
                <div
                  key={check.id}
                  className="rounded-xl border border-border-subtle bg-elevated p-5 sm:p-6"
                >
                  <div className="flex items-start gap-2.5">
                    <HelpCircle size={16} aria-hidden="true" className="mt-0.5 text-brand-magenta shrink-0" />
                    <h3 className="font-display text-sm sm:text-base font-bold text-ink">
                      {qIdx + 1}. {check.question}
                    </h3>
                  </div>

                  <div className="mt-4 space-y-2">
                    {check.options.map((opt, optIdx) => {
                      const picked = chosen === optIdx;
                      const right = optIdx === check.correctIndex;
                      let style = 'bg-canvas border-border-subtle hover:border-border-strong hover:bg-surface';
                      if (isAnswered) {
                        if (right) style = 'bg-[#EDF5ED] border-[#C6DEC8] text-[#1F4A24] font-semibold';
                        else if (picked) style = 'bg-[#FEECEB] border-[#FECDCA] text-[#B42318] font-semibold';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            recordMiniCheckAnswer(chapter.id, check.id, optIdx)
                          }
                          className={`block w-full rounded-lg border px-4 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p
                      aria-live="polite"
                      className="mt-3.5 rounded-lg border border-border-subtle bg-canvas px-4 py-2.5 text-xs leading-relaxed text-muted"
                    >
                      <strong className="text-ink">{isCorrect ? 'Correct! ' : 'Explanation: '}</strong>
                      <HighlightText text={check.explanation} variant="soft" />
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
            <span className="text-xs text-muted">
              {isCompleted
                ? 'Module completed!'
                : 'Finished reading and testing? Mark this module complete.'}
            </span>
            <button
              type="button"
              onClick={() => toggleChapterComplete(chapter.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-display text-xs font-semibold transition-colors cursor-pointer ${
                isCompleted
                  ? 'border-[#C6DEC8] bg-[#EDF5ED] text-[#1F4A24]'
                  : 'border-dark bg-dark text-white hover:bg-brand-magenta'
              }`}
            >
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{isCompleted ? 'Module Completed' : 'Complete Module'}</span>
            </button>
          </div>
        </section>

        {/* 7. CONNECTED ACROSS STUDIO (PRINCIPLES LIBRARY, PLAYGROUND & WORKSHOP) */}
        {(() => {
          const conn = CHAPTER_CONNECTIONS[chapter.id] ?? CHAPTER_CONNECTIONS['chapter-01'];
          return (
            <section
              aria-label="Connected studio resources"
              className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-6"
            >
              <span className="font-mono text-[10px] font-bold text-brand-magenta block">
                CONNECTED STUDIO ECOSYSTEM
              </span>
              <h2 className="mt-1 font-display text-lg font-bold text-ink">
                Connect this lesson to rules, live experiments, and real builds
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Link
                  to={conn.principleTo}
                  className="group flex items-center justify-between rounded-xl border border-border-subtle bg-surface p-3.5 no-underline hover:border-brand-magenta transition-colors"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-brand-magenta">
                      <Library size={11} /> PRINCIPLES LIBRARY
                    </span>
                    <span className="mt-1 block font-display text-xs font-bold text-ink">
                      {conn.principleLabel}
                    </span>
                  </div>
                  <ArrowRight size={13} className="text-muted group-hover:text-brand-magenta" />
                </Link>
                <Link
                  to={conn.playgroundTo}
                  className="group flex items-center justify-between rounded-xl border border-border-subtle bg-surface p-3.5 no-underline hover:border-brand-magenta transition-colors"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-brand-magenta">
                      <Sliders size={11} /> PLAYGROUND
                    </span>
                    <span className="mt-1 block font-display text-xs font-bold text-ink">
                      {conn.playgroundLabel}
                    </span>
                  </div>
                  <ArrowRight size={13} className="text-muted group-hover:text-brand-magenta" />
                </Link>
                <Link
                  to={conn.workshopTo}
                  className="group flex items-center justify-between rounded-xl border border-border-subtle bg-surface p-3.5 no-underline hover:border-brand-magenta transition-colors"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-brand-magenta">
                      <Layers size={11} /> WORKSHOP
                    </span>
                    <span className="mt-1 block font-display text-xs font-bold text-ink">
                      {conn.workshopLabel}
                    </span>
                  </div>
                  <ArrowRight size={13} className="text-muted group-hover:text-brand-magenta" />
                </Link>
              </div>
            </section>
          );
        })()}

        {/* 8. PREVIOUS / NEXT MODULE NAVIGATION */}
        <LearningNavigation prev={prev} next={next} />
      </div>
    </PageContainer>
  );
}
