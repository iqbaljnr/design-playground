import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { ContentSection } from '../components/learning/ContentSection';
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

interface PlaylistStep {
  id: string;
  kind: 'lesson' | 'practice' | 'review';
  title: string;
  durationMin: number;
  topicIndex?: number;
}

export function LearningModule() {
  const { chapterId = 'chapter-01' } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const chapter = getChapterById(chapterId);

  const completedChapters = useLearningStore((s) => s.completedChapters);
  const setCurrentChapter = useLearningStore((s) => s.setCurrentChapter);
  const markChapterComplete = useLearningStore((s) => s.markChapterComplete);
  const chapterMiniChecks = useLearningStore((s) => s.chapterMiniChecks);
  const recordMiniCheckAnswer = useLearningStore((s) => s.recordMiniCheckAnswer);

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [completedStepIds, setCompletedStepIds] = useState<string[]>([]);
  const [showGlossary, setShowGlossary] = useState(false);

  const steps: PlaylistStep[] = useMemo(() => {
    if (!chapter) return [];
    const lessonCount = chapter.topics.length;
    const perLessonMin = Math.max(
      2,
      Math.round(Math.max(chapter.durationMinutes - 8, lessonCount * 2) / Math.max(lessonCount, 1))
    );

    const list: PlaylistStep[] = chapter.topics.map((topic, idx) => ({
      id: topic.id,
      kind: 'lesson',
      title: topic.title,
      durationMin: perLessonMin,
      topicIndex: idx,
    }));

    list.push({
      id: `${chapter.id}-practice`,
      kind: 'practice',
      title: chapter.interactiveTitle,
      durationMin: 5,
    });

    list.push({
      id: `${chapter.id}-review`,
      kind: 'review',
      title: '3 Studio Rules & Quick Check',
      durationMin: 3,
    });

    return list;
  }, [chapter]);

  useEffect(() => {
    if (!chapter) return;
    setCurrentChapter(chapter.id);

    const hashId = location.hash.replace('#', '');
    const hashIdx = steps.findIndex((st) => st.id === hashId);
    setActiveStepIdx(hashIdx >= 0 ? hashIdx : 0);
    setCompletedStepIds(
      completedChapters.includes(chapter.id) ? steps.map((st) => st.id) : []
    );
    setShowGlossary(false);

    if (!hashId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter?.id, location.hash, setCurrentChapter]);

  if (!chapter) {
    return (
      <PageContainer>
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="font-poppins text-3xl font-bold text-ink">
            Module Not Found
          </h1>
          <p className="mt-3 text-muted">
            We could not find that module. Let us head back to the learning path.
          </p>
          <div className="mt-6">
            <Link
              to="/hub"
              className="inline-flex items-center gap-2 rounded-full bg-dark px-6 py-2.5 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta transition-colors"
            >
              <span>Back to Learning Path</span>
            </Link>
          </div>
        </div>
      </PageContainer>
    );
  }

  const isModuleCompleted = completedChapters.includes(chapter.id);
  const { next } = getAdjacentChapters(chapter.id);
  const savedAnswers = chapterMiniChecks[chapter.id] ?? {};

  const safeIdx = Math.min(activeStepIdx, Math.max(steps.length - 1, 0));
  const activeStep = steps[safeIdx];
  const isFirstStep = safeIdx === 0;
  const isLastStep = safeIdx >= steps.length - 1;

  const doneCount = isModuleCompleted
    ? steps.length
    : completedStepIds.filter((id) => steps.some((st) => st.id === id)).length;
  const progressPct =
    steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 0;

  const markStepVisited = (stepId: string) => {
    setCompletedStepIds((prev) =>
      prev.includes(stepId) ? prev : [...prev, stepId]
    );
  };

  const handleSelectStep = (idx: number) => {
    if (activeStep) markStepVisited(activeStep.id);
    setActiveStepIdx(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    if (isFirstStep) return;
    setActiveStepIdx((i) => Math.max(0, i - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (activeStep) markStepVisited(activeStep.id);
    if (!isLastStep) {
      setActiveStepIdx((i) => Math.min(steps.length - 1, i + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    markChapterComplete(chapter.id);
    setCompletedStepIds(steps.map((st) => st.id));
    if (next) {
      navigate(`/learn/${next.id}`);
    } else {
      navigate('/hub');
    }
  };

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

  const currentTopic =
    activeStep?.kind === 'lesson' && activeStep.topicIndex !== undefined
      ? chapter.topics[activeStep.topicIndex]
      : null;

  return (
    <PageContainer>
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 lg:px-8 lg:pt-8">
        {/* 1. CLEAN BREADCRUMB (Matches reference top bar) */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-sans text-xs sm:text-[13px] text-muted"
        >
          <Link to="/" className="hover:text-ink transition-colors no-underline text-muted">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/hub" className="hover:text-ink transition-colors no-underline text-muted">
            Learn
          </Link>
          <span aria-hidden="true">/</span>
          <span className="hidden sm:inline">{chapter.phaseLabel}</span>
          <span className="hidden sm:inline" aria-hidden="true">/</span>
          <span className="truncate max-w-[200px] sm:max-w-none">{chapter.title}</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-ink">Learning</span>
        </nav>

        {/* 2. TWO-COLUMN FOCUSED ACADEMY LAYOUT */}
        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* LEFT COLUMN: ACTIVE LESSON STAGE + CLEAN PREV/NEXT CONTROLS */}
          <div className="lg:col-span-8">
            {/* Active Step Title */}
            <h1 className="font-poppins text-2xl sm:text-3xl lg:text-[2.45rem] font-bold leading-[1.12] tracking-[-0.03em] text-ink max-w-[24ch]">
              {activeStep?.title}
            </h1>

            {/* Active Step Body */}
            <div className="mt-6">
              {activeStep?.kind === 'lesson' && currentTopic && (
                <ContentSection topic={currentTopic} />
              )}

              {activeStep?.kind === 'practice' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-sans text-[15px] leading-[1.65] text-ink/80 max-w-[58ch]">
                      <HighlightText text={chapter.interactiveInstructions} variant="soft" />
                    </p>
                    {chapter.linkedLabTool && (
                      <Link
                        to={`/lab?tool=${chapter.linkedLabTool}`}
                        className="font-display text-xs font-semibold text-brand-magenta no-underline hover:underline shrink-0"
                      >
                        Open full Playground &rarr;
                      </Link>
                    )}
                  </div>

                  <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                    {renderInteractiveDemo()}
                  </div>
                </div>
              )}

              {activeStep?.kind === 'review' && (
                <div className="space-y-8">
                  {/* 3 Core Rules Dark Strip */}
                  <div className="rounded-2xl bg-dark p-6 sm:p-7 text-white">
                    <div className="flex items-center gap-2 text-brand-orange">
                      <Sparkles size={14} aria-hidden="true" />
                      <span className="font-display text-xs font-semibold">
                        3 Studio Rules to Remember
                      </span>
                    </div>
                    <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {chapter.keyTakeaways.map((point, idx) => (
                        <li
                          key={idx}
                          className="rounded-xl border border-white/10 bg-white/[0.06] p-4"
                        >
                          <span className="font-mono text-xs font-bold text-brand-orange">
                            0{idx + 1}
                          </span>
                          <p className="mt-2 font-sans text-sm leading-[1.6] text-neutral-100">
                            <HighlightText text={point} variant="dark" />
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Quick Knowledge Check */}
                  <div className="space-y-4">
                    <h2 className="font-poppins text-lg sm:text-xl font-bold text-ink">
                      Quick Check
                    </h2>
                    {chapter.miniChecks.map((check, qIdx) => {
                      const chosen = savedAnswers[check.id];
                      const isAnswered = chosen !== undefined;
                      const isCorrect = chosen === check.correctIndex;

                      return (
                        <div
                          key={check.id}
                          className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-6"
                        >
                          <div className="flex items-start gap-2.5">
                            <HelpCircle
                              size={16}
                              aria-hidden="true"
                              className="mt-0.5 text-brand-magenta shrink-0"
                            />
                            <h3 className="font-display text-sm sm:text-[15px] font-bold text-ink">
                              {qIdx + 1}. {check.question}
                            </h3>
                          </div>

                          <div className="mt-4 space-y-2">
                            {check.options.map((opt, optIdx) => {
                              const picked = chosen === optIdx;
                              const right = optIdx === check.correctIndex;
                              let style =
                                'bg-canvas border-border-subtle hover:border-border-strong hover:bg-surface';
                              if (isAnswered) {
                                if (right)
                                  style =
                                    'bg-[#EDF5ED] border-[#C6DEC8] text-[#1F4A24] font-semibold';
                                else if (picked)
                                  style =
                                    'bg-[#FEECEB] border-[#FECDCA] text-[#B42318] font-semibold';
                              }

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() =>
                                    recordMiniCheckAnswer(chapter.id, check.id, optIdx)
                                  }
                                  className={`block w-full rounded-xl border px-4 py-2.5 text-left font-sans text-sm transition-colors cursor-pointer ${style}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {isAnswered && (
                            <p
                              aria-live="polite"
                              className="mt-3.5 rounded-xl border border-border-subtle bg-canvas px-4 py-2.5 font-sans text-xs sm:text-sm leading-relaxed text-ink/80"
                            >
                              <strong className="text-ink">
                                {isCorrect ? 'Spot on. ' : 'Mentor note: '}
                              </strong>
                              <HighlightText text={check.explanation} variant="soft" />
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Left/Right Action Row (Matches reference outline left + solid dark Next right) */}
            <div className="mt-9 pt-6 border-t border-border-subtle flex items-center justify-between gap-4">
              {isFirstStep ? (
                <Link
                  to="/hub"
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-ink/25 bg-elevated px-5 sm:px-6 py-2.5 font-display text-xs sm:text-sm font-semibold text-ink no-underline hover:border-ink transition-colors"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>All Modules</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-ink/25 bg-elevated px-5 sm:px-6 py-2.5 font-display text-xs sm:text-sm font-semibold text-ink hover:border-ink transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Previous</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="btn-press inline-flex items-center gap-2 rounded-full bg-dark px-6 sm:px-7 py-2.5 font-display text-xs sm:text-sm font-semibold text-white hover:bg-brand-magenta transition-colors cursor-pointer"
              >
                <span>
                  {isLastStep
                    ? next
                      ? `Next: M${next.number}`
                      : 'Complete Module'
                    : 'Next'}
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: STICKY PROGRESS BAR & CLEAN VERTICAL SYLLABUS */}
          <aside
            aria-label="Module lessons checklist"
            className="lg:col-span-4 lg:sticky lg:top-24"
          >
            {/* Top Progress Bar + Percentage */}
            <div className="flex items-center gap-3 mb-7">
              <div className="h-2.5 flex-1 overflow-hidden rounded-full border border-border-subtle bg-elevated">
                <div
                  className="h-full rounded-full bg-brand-magenta transition-[width] duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-display text-xs font-bold text-ink tabular-nums shrink-0">
                {progressPct}%
              </span>
            </div>

            {/* Clean Vertical Playlist */}
            <nav aria-label="Module steps">
              <ul className="space-y-4">
                {steps.map((step, idx) => {
                  const isActive = idx === safeIdx;
                  const isDone =
                    isModuleCompleted || completedStepIds.includes(step.id);

                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        aria-current={isActive ? 'step' : undefined}
                        className="group flex w-full items-start gap-3.5 text-left cursor-pointer"
                      >
                        {/* Status Dot: Active Radio / Done Check / Open Circle */}
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full transition-colors ${
                            isActive
                              ? 'border-[1.5px] border-ink bg-elevated'
                              : isDone
                              ? 'bg-brand-magenta text-white'
                              : 'border border-border-strong bg-elevated group-hover:border-ink'
                          }`}
                        >
                          {isActive ? (
                            <span className="h-2 w-2 rounded-full bg-ink" />
                          ) : isDone ? (
                            <Check size={11} strokeWidth={2.8} />
                          ) : null}
                        </span>

                        <span className="min-w-0">
                          <span
                            className={`block font-display text-[13.5px] leading-snug transition-colors ${
                              isActive
                                ? 'font-bold text-ink'
                                : 'font-medium text-ink/75 group-hover:text-ink'
                            }`}
                          >
                            {step.title}
                          </span>
                          <span className="mt-0.5 block font-sans text-xs text-muted tabular-nums">
                            {step.durationMin} min
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Quiet Collapsible Vocabulary Reference */}
            {chapter.terminology.length > 0 && (
              <div className="mt-8 pt-5 border-t border-border-subtle">
                <button
                  type="button"
                  onClick={() => setShowGlossary((v) => !v)}
                  aria-expanded={showGlossary}
                  className="flex w-full items-center justify-between font-display text-xs font-semibold text-muted hover:text-ink transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen size={13} aria-hidden="true" />
                    <span>Key Terms ({chapter.terminology.length})</span>
                  </span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      showGlossary ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {showGlossary && (
                  <dl className="mt-4 space-y-3">
                    {chapter.terminology.map((item) => (
                      <div key={item.term}>
                        <dt className="font-display text-xs font-bold text-ink">
                          {item.term}
                        </dt>
                        <dd className="mt-0.5 font-sans text-xs leading-relaxed text-ink/75">
                          <HighlightText text={item.definition} variant="soft" />
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </PageContainer>
  );
}
