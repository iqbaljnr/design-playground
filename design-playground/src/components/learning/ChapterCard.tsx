import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import type { Chapter } from '../../types/curriculum';
import { HighlightText } from '../ui/HighlightText';

interface ChapterCardProps {
  chapter: Chapter;
  completed?: boolean;
  isCurrent?: boolean;
}

export function ChapterCard({
  chapter,
  completed = false,
  isCurrent = false,
}: ChapterCardProps) {
  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-elevated transition-colors duration-200 ${
        isCurrent
          ? 'border-brand-magenta ring-1 ring-brand-magenta/30'
          : 'border-border-subtle hover:border-border-strong'
      }`}
    >
      <div className="p-6">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-brand-magenta">
              M{chapter.number}
            </span>
            <span className="text-border-strong" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
              <Clock size={11} aria-hidden="true" />
              <span>{chapter.durationMinutes} min</span>
            </span>
          </div>

          {completed && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#C6DEC8] bg-[#EDF5ED] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#1F4A24]">
              <CheckCircle2 size={11} aria-hidden="true" /> Done
            </span>
          )}
        </div>

        {/* Title & Core Summary */}
        <h3 className="mt-4 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-brand-magenta">
          {chapter.title}
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-2">
          <HighlightText text={chapter.subtitle} variant="soft" />
        </p>

        {/* Lesson Topics Count */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[10.5px] font-medium text-muted">
            {chapter.topics.length} Lessons
          </span>
          <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[10.5px] font-medium text-muted">
            Interactive Playground
          </span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="border-t border-border-subtle bg-surface/50 px-6 py-3.5 transition-colors group-hover:bg-surface">
        <Link
          to={`/learn/${chapter.id}`}
          className="flex items-center justify-between font-display text-xs font-semibold text-ink no-underline transition-colors group-hover:text-brand-magenta"
        >
          <span>{completed ? 'Review Module' : 'Explore Module'}</span>
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
