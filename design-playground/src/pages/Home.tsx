import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Grid as GridIcon,
  Layers,
  Palette,
  Sliders,
  Sparkles,
  Type,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { HighlightText } from '../components/ui/HighlightText';
import { CHAPTERS } from '../content/modules';
import { useLearningStore } from '../stores/learningStore';
import { HeroShowcaseFan } from '../components/home/HeroShowcaseFan';

const STAGES = [
  {
    num: '01',
    verb: 'OBSERVE',
    card: 'border-border-subtle bg-elevated text-ink',
    pill: 'border-border-subtle bg-surface text-ink',
    stepColor: 'text-brand-magenta',
    descColor: 'text-muted',
    variant: 'soft' as const,
    desc: 'Compare **everyday graphics** with **functional UI** and understand what makes design truly work.',
  },
  {
    num: '02',
    verb: 'DECONSTRUCT',
    card: 'border-border-subtle bg-elevated text-ink',
    pill: 'border-border-subtle bg-surface text-ink',
    stepColor: 'text-brand-magenta',
    descColor: 'text-muted',
    variant: 'soft' as const,
    desc: 'Inspect real posters and screens: **typography hierarchy, color rules**, and **spatial grids**.',
  },
  {
    num: '03',
    verb: 'PRACTICE',
    card: 'border-border-subtle bg-elevated text-ink',
    pill: 'border-[#F2B8CD] bg-[#FCECF1] text-[#9E1148]',
    stepColor: 'text-brand-magenta',
    descColor: 'text-muted',
    variant: 'soft' as const,
    desc: 'Master the **3 Core Principles** (Color Theory, Typography, 8pt Grids) and apply them in **Figma**.',
  },
  {
    num: '04',
    verb: 'BUILD',
    card: 'border-dark bg-dark text-white',
    pill: 'border-[#2A2928] bg-[#20201F] text-brand-orange',
    stepColor: 'text-brand-orange',
    descColor: 'text-on-dark-muted',
    variant: 'dark' as const,
    desc: 'Construct **clean digital hero sections** and UI components with proper auto layout.',
  },
];

export function Home() {
  const completedCount = useLearningStore((s) => s.completedChapters.length);

  return (
    <PageContainer>
      {/* 1. SIGNATURE HERO — "STORIES IN MOTION" WITH 3D SHOWCASE FAN */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-canvas pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Centered Minimalist Modern Hero Title Area */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl text-center"
          >
            {/* Top context badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-1 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta animate-pulse" aria-hidden="true" />
              <span className="font-display text-xs font-bold text-ink">
                Creative Workshop 2026
              </span>
              <span className="text-border-strong" aria-hidden="true">/</span>
              <span className="font-mono text-xs text-muted">
                From Design to UI/UX
              </span>
            </div>

            {/* Giant bold centerpiece headline inspired by reference image */}
            <h1 className="font-display text-[1.65rem] xs:text-3xl font-extrabold tracking-tight text-ink sm:text-6xl lg:text-[5.25rem] lg:leading-[1.05]">
              Stories in Motion
            </h1>

            {/* Editorial subtitle */}
            <p className="mt-2.5 mx-auto max-w-[320px] sm:max-w-none font-display text-sm font-bold text-brand-magenta sm:text-2xl tracking-normal sm:tracking-tight">
              From Visual Thinking <br className="sm:hidden" />to Digital Interface
            </p>

            {/* Supporting description */}
            <p className="mt-3.5 mx-auto max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              A beginner-friendly design studio guiding you through visual hierarchy,
              color harmony, spatial grids, and professional Figma workflows.
            </p>

            {/* Hero Action CTA buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button to="/hub" variant="cobalt" size="lg">
                <span>Start Exploring</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/design-guide" variant="secondary" size="lg">
                <Sparkles size={16} aria-hidden="true" />
                <span>3 Core Principles</span>
              </Button>
              <Button to="/figma" variant="secondary" size="lg">
                <Layers size={16} aria-hidden="true" />
                <span>Figma Guide</span>
              </Button>
            </div>

            {completedCount > 0 && (
              <p className="mt-4 font-display text-xs font-semibold text-brand-magenta tabular-nums">
                Saved Progress: {completedCount}/7 Modules Completed
              </p>
            )}
          </motion.div>

          {/* 3D Showcase Fan Deck Arena */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-12"
          >
            <HeroShowcaseFan />
          </motion.div>

          {/* Architectural Reference Metadata Strip */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 border-t border-border-subtle pt-6 sm:grid-cols-4 max-w-4xl mx-auto text-center"
          >
            <div className="rounded-xl border border-border-subtle bg-elevated p-3">
              <dt className="text-xs font-medium text-muted">Project Name</dt>
              <dd className="mt-1 font-display text-sm font-bold text-ink">
                Design to UI/UX
              </dd>
            </div>
            <div className="rounded-xl border border-border-subtle bg-elevated p-3">
              <dt className="text-xs font-medium text-muted">Presented By</dt>
              <dd className="mt-1 font-display text-sm font-bold text-ink">
                Blakk
              </dd>
            </div>
            <div className="rounded-xl border border-border-subtle bg-elevated p-3">
              <dt className="text-xs font-medium text-muted">Presented To</dt>
              <dd className="mt-1 font-display text-sm font-bold text-ink">
                Informatics Student
              </dd>
            </div>
            <div className="rounded-xl border border-border-subtle bg-elevated p-3">
              <dt className="text-xs font-medium text-muted">Edition / Year</dt>
              <dd className="mt-1 font-display text-sm font-bold text-ink">
                2026
              </dd>
            </div>
          </motion.dl>
        </div>
      </section>

      {/* 2. CURRICULUM MODULES — 7 NUMBERED CARDS WITH SMOOTH STAGGER & HOVER */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-border-subtle pb-5">
            <div>
              <span className="font-display text-xs font-semibold text-brand-magenta">
                Interactive Learning Modules
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                07 Structured Modules
              </h2>
            </div>
            <Link
              to="/hub"
              className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-brand-magenta hover:underline"
            >
              <span>View All 7 Modules</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {CHAPTERS.map((chapter) => (
              <motion.div
                key={chapter.id}
                whileHover={{ y: -6, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
                whileTap={{ scale: 0.98 }}
                className="h-full"
              >
                <Link
                  to={`/learn/${chapter.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-6 text-ink no-underline shadow-xs transition-colors duration-150 hover:border-brand-magenta"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-brand-magenta">
                        {chapter.number}
                      </span>
                      <span className="rounded-full bg-surface px-2.5 py-0.5 font-display text-[11px] font-medium text-muted tabular-nums">
                        {chapter.durationMinutes} min
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink group-hover:text-brand-magenta transition-colors">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-3">
                      {chapter.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-3 text-xs font-semibold text-ink group-hover:text-brand-magenta transition-colors">
                    <span>Start Module</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. FOUR EDITORIAL TILES — STRUCTURED WORKSHOP FLOW */}
      <section className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 max-w-2xl">
            <span className="font-display text-xs font-semibold text-brand-magenta">
              Studio Methodology
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              From Visual Eye to Digital Interface
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              The four stages every beginner walks through during the workshop.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          >
            {STAGES.map((step) => (
              <motion.div
                key={step.num}
                whileHover={{ y: -5, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${step.card}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-sm font-extrabold ${step.stepColor}`}>
                      {step.num}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-display text-[10px] font-bold tracking-wider ${step.pill}`}
                    >
                      STAGE {step.num}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                    {step.verb}
                  </h3>
                  <p className={`mt-2 text-xs leading-relaxed ${step.descColor}`}>
                    <HighlightText text={step.desc} variant={step.variant} />
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. FOUNDATIONAL DESIGN SYSTEM — 3 CORE PRINCIPLES */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-display text-xs font-semibold text-brand-magenta">
                Foundational Design System
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                3 Core Principles of Design
              </h2>
              <p className="mt-2 text-sm text-muted max-w-2xl">
                Master the three fundamental pillars of modern digital products: color harmony, typographic hierarchy, and spatial order.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/design-guide" variant="cobalt">
                <Sparkles size={15} aria-hidden="true" />
                <span>Open Design Guide</span>
              </Button>
              <Button to="/lab" variant="secondary">
                <Sliders size={15} aria-hidden="true" />
                <span>Interactive Lab</span>
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            <motion.div whileHover={{ y: -6, transition: { duration: 0.18 } }} className="h-full">
              <Link
                to="/design-guide"
                className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-7 text-ink no-underline shadow-xs transition-colors duration-150 hover:border-brand-magenta"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Badge tone="orange">Pillar 01</Badge>
                    <Palette size={18} className="text-brand-orange" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight group-hover:text-brand-magenta transition-colors">
                    Color Theory &amp; 60-30-10
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    Master the 12-segment color wheel, complementary harmonies, and the 60-30-10 rule for action-driving CTAs.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 font-display text-xs font-semibold text-brand-magenta">
                  <span>Explore Color Theory</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </div>
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -6, transition: { duration: 0.18 } }} className="h-full">
              <Link
                to="/design-guide"
                className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-7 text-ink no-underline shadow-xs transition-colors duration-150 hover:border-brand-magenta"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Badge tone="cobalt">Pillar 02</Badge>
                    <Type size={18} className="text-brand-magenta" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight group-hover:text-brand-magenta transition-colors">
                    Typography &amp; Modular Scale
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    Establish clear reading hierarchies, proportional line-heights, comfortable measure, and font pairing.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 font-display text-xs font-semibold text-brand-magenta">
                  <span>Explore Typography</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </div>
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -6, transition: { duration: 0.18 } }} className="h-full">
              <Link
                to="/design-guide"
                className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-7 text-ink no-underline shadow-xs transition-colors duration-150 hover:border-brand-magenta"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Badge tone="dark">Pillar 03</Badge>
                    <GridIcon size={18} className="text-ink" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight group-hover:text-brand-magenta transition-colors">
                    8pt Spatial Grid &amp; Layout
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    Responsive layout grids, spatial anatomy of Margin, Padding, and Gutter for consistent composition.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 font-display text-xs font-semibold text-brand-magenta">
                  <span>Explore Grid &amp; Layout</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. QUICK WORKSHOP LAUNCHBAND */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 rounded-3xl border border-dark bg-dark p-8 text-white sm:p-10 lg:flex-row lg:items-center shadow-xs"
          >
            <div className="max-w-2xl">
              <span className="font-display text-xs font-semibold text-brand-orange">
                Class &amp; Self-Study Studio
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Everything Runs Right Here in One Shared Workspace
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-on-dark-muted">
                Explore 7 structured modules, master the 3 Core Principles, experiment in interactive sandboxes, and construct real interfaces in Figma.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/design-guide" variant="cobalt">
                <Sparkles size={16} aria-hidden="true" />
                <span>Open Design Guide</span>
              </Button>
              <Link
                to="/figma"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2A2928] bg-[#20201F] px-5 py-2.5 font-display text-sm font-semibold text-white no-underline transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <Layers size={16} aria-hidden="true" />
                <span>Figma Guide</span>
              </Link>
              <Link
                to="/lab"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2A2928] bg-[#20201F] px-5 py-2.5 font-display text-sm font-semibold text-white no-underline transition-colors hover:border-brand-magenta hover:text-brand-magenta"
              >
                <Compass size={16} aria-hidden="true" />
                <span>Design Lab</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageContainer>
  );
}
