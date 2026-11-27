import type { ChapterTopic } from '../../types/curriculum';
import { TopicDiagram } from './TopicDiagram';
import { HighlightText } from '../ui/HighlightText';

interface ContentSectionProps {
  topic: ChapterTopic;
  stepLabel?: string;
}

export function ContentSection({ topic, stepLabel }: ContentSectionProps) {
  return (
    <article
      id={topic.id}
      className="rounded-2xl border border-border-subtle bg-elevated p-6 sm:p-8 transition-colors"
    >
      {/* Lesson Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div className="flex items-center gap-2.5">
          <span className="rounded-md bg-surface px-2.5 py-0.5 font-mono text-xs font-bold text-brand-magenta">
            Lesson {topic.number}
          </span>
          <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
            {topic.title}
          </h3>
        </div>
        {stepLabel && (
          <span className="font-mono text-xs text-muted tabular-nums">
            {stepLabel}
          </span>
        )}
      </div>

      {/* 1. Core Rule / Plain-Language Statement */}
      <div className="mt-5">
        <p className="font-display text-base sm:text-lg font-semibold leading-[1.55] text-ink max-w-[65ch]">
          <HighlightText text={topic.summary} variant="soft" />
        </p>
      </div>

      {/* 2. Visual Illustration / Diagram */}
      {topic.diagram && (
        <div className="mt-6 overflow-hidden rounded-xl border border-border-subtle bg-canvas/60 p-4 sm:p-5">
          <TopicDiagram kind={topic.diagram} />
        </div>
      )}

      {/* 3. Before vs After Comparison */}
      {topic.beforeAfter && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border-subtle bg-[#FAF7F7] p-4 sm:p-5">
            <span className="inline-block rounded-full border border-border-subtle bg-elevated px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#9E1148]">
              BEFORE · {topic.beforeAfter.beforeTitle}
            </span>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink font-medium">
              <HighlightText text={topic.beforeAfter.beforeNote} variant="soft" />
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-[#F6F9F6] p-4 sm:p-5">
            <span className="inline-block rounded-full border border-border-subtle bg-elevated px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#1F4A24]">
              AFTER · {topic.beforeAfter.afterTitle}
            </span>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink font-medium">
              <HighlightText text={topic.beforeAfter.afterNote} variant="soft" />
            </p>
          </div>
        </div>
      )}

      {/* 4. Bite-Sized Key Points & Everyday Relatable Example */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <span className="block font-mono text-xs font-bold text-muted mb-2">
            Key Principles
          </span>
          <ul className="space-y-3 font-sans text-[13.5px] sm:text-sm leading-[1.68] text-ink/90">
            {topic.details.map((tip, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-magenta"
                />
                <span>
                  <HighlightText text={tip} variant="soft" />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5 text-[13.5px] sm:text-sm lg:col-span-5">
          <span className="block font-display text-xs font-bold text-ink">
            Everyday Example
          </span>
          <p className="mt-2 font-sans leading-[1.68] text-muted-surface font-normal">
            <HighlightText text={topic.exampleNote} variant="soft" />
          </p>
        </div>
      </div>
    </article>
  );
}
