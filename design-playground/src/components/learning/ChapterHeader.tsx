import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { Chapter } from '../../types/curriculum';
import { HighlightText } from '../ui/HighlightText';

interface ChapterHeaderProps {
  chapter: Chapter;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

export function ChapterHeader({
  chapter,
  isCompleted,
  onToggleComplete,
}: ChapterHeaderProps) {
  return (
    <section className="border-b border-border-subtle bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Back Link */}
        <div className="mb-4">
          <Link
            to="/hub"
            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-muted hover:text-ink transition-colors no-underline"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>All Modules</span>
          </Link>
        </div>

        {/* Title & Metadata */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="mb-2.5 flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-brand-magenta">
                Module {chapter.number}
              </span>
              <span className="text-border-strong" aria-hidden="true">·</span>
              <span className="font-mono text-xs text-muted">
                {chapter.durationMinutes} min read
              </span>
              <span className="text-border-strong" aria-hidden="true">·</span>
              <span className="font-mono text-xs text-muted">
                {chapter.topics.length} Lessons
              </span>
            </div>

            <h1 className="font-poppins text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.09] tracking-[-0.03em] text-ink">
              {chapter.title}
            </h1>

            <p className="mt-2.5 font-sans text-sm sm:text-[15px] leading-[1.65] text-muted-surface font-normal max-w-xl">
              <HighlightText text={chapter.subtitle} variant="soft" />
            </p>
          </div>

          {/* Simple Complete Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-xs font-semibold transition-colors cursor-pointer ${
                isCompleted
                  ? 'border-[#C6DEC8] bg-[#EDF5ED] text-[#1F4A24]'
                  : 'border-border-strong bg-elevated text-ink hover:border-dark'
              }`}
            >
              <CheckCircle2 size={14} aria-hidden="true" className={isCompleted ? 'text-[#1F4A24]' : 'text-muted'} />
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
