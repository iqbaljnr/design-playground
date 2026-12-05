import { Compass, Lightbulb } from 'lucide-react';
import type { ChapterTopic } from '../../types/curriculum';
import { TopicDiagram } from './TopicDiagram';
import { HighlightText } from '../ui/HighlightText';

interface ContentSectionProps {
  topic: ChapterTopic;
}

export function ContentSection({ topic }: ContentSectionProps) {
  return (
    <article id={topic.id} className="space-y-7">
      {/* 1. Primary Visual Stage (Matches reference focal media canvas) */}
      {topic.diagram && (
        <div className="overflow-hidden rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
          <TopicDiagram kind={topic.diagram} />
        </div>
      )}

      {/* 2. Core Thesis Statement */}
      <p className="font-display text-base sm:text-[1.125rem] font-semibold leading-[1.58] text-ink max-w-[62ch]">
        <HighlightText text={topic.summary} variant="soft" />
      </p>

      {/* 3. Crisp Mentor Points (Clean Scannable List — Zero Heavy Card Clutter) */}
      <ol className="space-y-3.5 max-w-[64ch]">
        {topic.details.map((point, index) => (
          <li key={index} className="flex items-start gap-3.5">
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface border border-border-subtle font-mono text-[11px] font-bold text-ink tabular-nums"
            >
              {index + 1}
            </span>
            <span className="font-sans text-[15px] leading-[1.68] text-ink/85">
              <HighlightText text={point} variant="soft" />
            </span>
          </li>
        ))}
      </ol>

      {/* 4. Before vs. After Critique (When Present) */}
      {topic.beforeAfter && (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 pt-1">
          <div className="rounded-2xl border border-[#F3D5D5] bg-[#FDF7F7] p-4 sm:p-5">
            <span className="block font-mono text-[11px] font-bold text-[#9E1148]">
              WEAK DRAFT · {topic.beforeAfter.beforeTitle}
            </span>
            <p className="mt-1.5 font-sans text-sm leading-[1.62] text-ink/85">
              <HighlightText text={topic.beforeAfter.beforeNote} variant="soft" />
            </p>
          </div>
          <div className="rounded-2xl border border-[#CFE4D1] bg-[#F5FAF5] p-4 sm:p-5">
            <span className="block font-mono text-[11px] font-bold text-[#1F4A24]">
              STUDIO FIX · {topic.beforeAfter.afterTitle}
            </span>
            <p className="mt-1.5 font-sans text-sm leading-[1.62] text-ink/85">
              <HighlightText text={topic.beforeAfter.afterNote} variant="soft" />
            </p>
          </div>
        </div>
      )}

      {/* 5. Practical Example + Mentor Desk Note */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 pt-1">
        <div className="rounded-2xl border border-border-subtle bg-elevated p-4 sm:p-5">
          <div className="flex items-center gap-2 text-ink">
            <Compass size={14} className="text-brand-magenta shrink-0" aria-hidden="true" />
            <span className="font-display text-xs font-bold">
              In Real Design Work
            </span>
          </div>
          <p className="mt-2 font-sans text-sm leading-[1.62] text-ink/80">
            <HighlightText text={topic.exampleNote} variant="soft" />
          </p>
        </div>

        {topic.mentorNote && (
          <div className="rounded-2xl border border-[#D0C8FF] bg-[#F6F5FF] p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[#4929D6]">
              <Lightbulb size={14} className="shrink-0" aria-hidden="true" />
              <span className="font-display text-xs font-bold">
                Mentor’s Desk Critique
              </span>
            </div>
            <p className="mt-2 font-sans text-sm leading-[1.62] text-ink/85">
              <HighlightText text={topic.mentorNote} variant="soft" />
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
