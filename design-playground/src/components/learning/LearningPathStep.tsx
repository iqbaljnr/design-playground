import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import type { Chapter } from '../../types/curriculum';
import { HighlightText } from '../ui/HighlightText';

import imgEx1 from '../../assets/figma_assets/examples/1.jpeg';
import imgEx2 from '../../assets/figma_assets/examples/2.png';
import imgChairAesthetic from '../../assets/chair_aesthetic.png';
import imgChairDesign from '../../assets/chair_design.png';

export interface LearningPathMeta {
  stepLabel: string;
  conceptualTitle: string;
  outcome: string;
  keyUnlocks: string[];
}

export const LEARNING_PATH_META: Record<string, LearningPathMeta> = {
  'chapter-01': {
    stepLabel: '01 · Visual Thinking',
    conceptualTitle: 'See Intent Before Decoration',
    outcome: 'Distinguish art from purposeful visual communication and map how viewers scan first.',
    keyUnlocks: ['Design vs. Art', 'First-Glance Focus', '4-Step Process'],
  },
  'chapter-02': {
    stepLabel: '02 · Visual Elements',
    conceptualTitle: 'Vocabulary of Form & Space',
    outcome: 'Break any poster or screen down into line, shape, depth, surface texture, and negative space.',
    keyUnlocks: ['7 Core Elements', 'Figure-Ground', 'Active Whitespace'],
  },
  'chapter-03': {
    stepLabel: '03 · Principles & Hierarchy',
    conceptualTitle: 'Organize Attention Without Noise',
    outcome: 'Apply contrast, balance, and 1-2-3 hierarchy so scattered information reads effortlessly.',
    keyUnlocks: ['Visual Contrast', 'Asymmetric Balance', '1-2-3 Reading Flow'],
  },
  'chapter-04': {
    stepLabel: '04 · Color & Typography',
    conceptualTitle: 'Voice, Tone & Accessible Contrast',
    outcome: 'Pair expressive display scales with readable body text and calibrated 60-30-10 color harmony.',
    keyUnlocks: ['Modular Type Scale', '60-30-10 Rule', 'WCAG 4.5:1'],
  },
  'chapter-05': {
    stepLabel: '05 · Layout & Spatial Systems',
    conceptualTitle: 'Structure Elements Across Grids',
    outcome: 'Anchor posters and web heroes to 12-column Swiss grids, gutters, and 8pt spatial cadence.',
    keyUnlocks: ['12-Col Swiss Grid', 'Z & F Scan Paths', '8pt Rhythm'],
  },
  'chapter-06': {
    stepLabel: '06 · Canvas & Core Tools',
    conceptualTitle: 'Master the Figma Workspace',
    outcome: 'Navigate Figma’s 4 core zones, think in Frames instead of flat groups, and speed up with shortcuts.',
    keyUnlocks: ['UI3 Workspace', 'Frames (F) vs Groups', '8 Essential Keys'],
  },
  'chapter-07': {
    stepLabel: '07 · Auto Layout & Components',
    conceptualTitle: 'Engineer Reusable UI Systems',
    outcome: 'Build adaptive Auto Layout stacks, Hug/Fill containers, and reusable interactive components.',
    keyUnlocks: ['Auto Layout (⇧A)', 'Hug vs. Fill', 'Component Variants'],
  },
};

function renderStepPreview(chapterId: string) {
  switch (chapterId) {
    case 'chapter-01':
      return (
        <img
          src={imgEx1}
          alt="Visual thinking editorial reference"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      );
    case 'chapter-02':
      return (
        <img
          src={imgChairAesthetic}
          alt="Sculptural form and negative space reference"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      );
    case 'chapter-03':
      return (
        <img
          src={imgChairDesign}
          alt="Hierarchy and focal balance poster reference"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      );
    case 'chapter-04':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#14161A] p-4 text-white select-none">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold text-white/75">
              TYPE + COLOR
            </span>
            <span className="rounded-full bg-brand-magenta px-2 py-0.5 font-mono text-[9px] font-bold">
              WCAG 4.5:1
            </span>
          </div>
          <div className="my-auto py-1">
            <p className="font-poppins text-xl font-bold leading-tight tracking-[-0.025em]">
              Tone &amp; <span className="text-[#A896FF]">Clarity.</span>
            </p>
            <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full border border-white/15">
              <div className="w-[60%] bg-[#EDEEF0]" />
              <div className="w-[30%] bg-[#272A33]" />
              <div className="w-[10%] bg-brand-magenta" />
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-white/60">
            <span>60% GROUND</span>
            <span>30% INK</span>
            <span>10% ACCENT</span>
          </div>
        </div>
      );
    case 'chapter-05':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#EDEEF0] p-4 text-ink select-none">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold text-ink">
              12-COL SWISS GRID
            </span>
            <span className="font-mono text-[9px] font-bold text-brand-magenta">
              8PT RHYTHM
            </span>
          </div>
          <div className="my-auto grid grid-cols-6 gap-1.5 py-2">
            <div className="col-span-4 h-14 rounded-lg bg-dark p-2 text-white flex items-end">
              <span className="font-mono text-[8.5px]">68% ANCHOR</span>
            </div>
            <div className="col-span-2 h-14 rounded-lg border border-border-strong bg-white p-2 flex items-end">
              <span className="font-mono text-[8.5px] text-muted">32% RAIL</span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-ink/10 pt-2 font-mono text-[9px] text-muted-surface">
            <span>MARGINS · GUTTERS</span>
            <span>Z / F FLOW</span>
          </div>
        </div>
      );
    case 'chapter-06':
      return (
        <img
          src={imgEx2}
          alt="Figma frame architecture and dark UI canvas"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      );
    case 'chapter-07':
    default:
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#1F1638] p-4 text-white select-none">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold text-[#C4B5FD]">
              AUTO LAYOUT · ⇧A
            </span>
            <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[9px] font-bold">
              COMPONENT
            </span>
          </div>
          <div className="my-auto space-y-2 rounded-xl border border-white/20 bg-white/10 p-3">
            <div className="flex items-center justify-between">
              <span className="h-2 w-14 rounded-full bg-white/80" />
              <span className="font-mono text-[8px] text-[#C4B5FD]">HUG</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-brand-magenta px-3 py-1.5">
              <span className="font-display text-[10px] font-bold">Primary Action</span>
              <span className="font-mono text-[8px] text-white/85">GAP 8px</span>
            </div>
          </div>
          <div className="font-mono text-[9px] text-white/65">
            FRAME · PADDING · VARIANTS
          </div>
        </div>
      );
  }
}

interface LearningPathStepProps {
  chapter: Chapter;
  stepNumber: number;
  completed?: boolean;
  isCurrent?: boolean;
}

export function LearningPathStep({
  chapter,
  stepNumber,
  completed = false,
  isCurrent = false,
}: LearningPathStepProps) {
  const meta = LEARNING_PATH_META[chapter.id];

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-elevated transition-all duration-200 hover:-translate-y-0.5 ${
        isCurrent
          ? 'border-brand-magenta ring-2 ring-brand-magenta/25'
          : 'border-border-subtle hover:border-border-strong'
      }`}
    >
      <div>
        {/* Curated Visual Specimen Header */}
        <div className="relative h-44 w-full overflow-hidden border-b border-border-subtle bg-surface">
          {renderStepPreview(chapter.id)}

          {/* Top Progression Step Pill */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/80 px-2.5 py-1 font-mono text-[10px] font-bold text-white">
            <span>{meta ? meta.stepLabel : `M${chapter.number}`}</span>
          </div>

          {/* Status Pill */}
          <div className="absolute top-3 right-3">
            {completed ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#C6DEC8] bg-[#EDF5ED] px-2.5 py-1 font-display text-[10.5px] font-semibold text-[#1F4A24]">
                <CheckCircle2 size={11} aria-hidden="true" />
                <span>Completed</span>
              </span>
            ) : isCurrent ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-magenta px-2.5 py-1 font-display text-[10.5px] font-semibold text-white">
                <Sparkles size={11} aria-hidden="true" />
                <span>Up Next</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink">
                <Clock size={10} aria-hidden="true" />
                <span>{chapter.durationMinutes} min</span>
              </span>
            )}
          </div>
        </div>

        {/* Curated Knowledge Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted">
            <span>
              Step {String(stepNumber).padStart(2, '0')} · Module {chapter.number}
            </span>
            <span>{chapter.topics.length} topics</span>
          </div>

          <h3 className="mt-2 font-display text-lg sm:text-xl font-bold leading-snug text-ink group-hover:text-brand-magenta transition-colors">
            {chapter.title}
          </h3>

          <p className="mt-1.5 text-xs leading-relaxed text-muted-surface">
            {meta ? (
              meta.outcome
            ) : (
              <HighlightText text={chapter.subtitle} variant="soft" />
            )}
          </p>

          {/* Concepts Unlocked */}
          {meta && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {meta.keyUnlocks.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border-subtle bg-canvas px-2 py-0.5 font-mono text-[10px] font-medium text-muted-surface"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Progression Footer CTA */}
      <div className="border-t border-border-subtle bg-surface/60 px-5 sm:px-6 py-3.5 transition-colors group-hover:bg-surface">
        <Link
          to={`/learn/${chapter.id}`}
          className="flex items-center justify-between font-display text-xs font-semibold text-ink no-underline transition-colors group-hover:text-brand-magenta"
        >
          <span>
            {completed
              ? 'Review Module'
              : isCurrent
              ? 'Continue Path'
              : 'Open Step'}
          </span>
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
