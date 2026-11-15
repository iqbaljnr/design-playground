import { Link } from 'react-router-dom';
import {
  ArrowRight,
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

export function Home() {
  const completedCount = useLearningStore((s) => s.completedChapters.length);

  return (
    <PageContainer>
      {/* 1. WORKSHOP HERO — SOFT OFF-WHITE CREATIVE STUDIO */}
      <section className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8 lg:pt-20 lg:pb-14">
          <div className="max-w-5xl">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F2B8CD] bg-[#FCECF1] px-3 py-1 font-display text-xs font-bold text-[#9E1148]">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" aria-hidden="true" />
                Creative Workshop
              </span>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <span className="font-display text-xs font-medium text-muted tabular-nums">
                07 Modules · 03 Core Principles · Figma Guide
              </span>
            </div>

            <h1 className="font-display text-[2.25rem] font-extrabold leading-[0.98] tracking-[-0.03em] text-ink sm:text-[3.75rem] lg:text-[4.6rem]">
              FROM VISUAL THINKING TO DIGITAL INTERFACE.
            </h1>

            <p className="mt-4 font-display text-lg font-semibold tracking-[-0.015em] text-brand-magenta sm:text-xl">
              &ldquo;From Design To UI/UX&rdquo;
            </p>

            <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-muted sm:text-base">
              <HighlightText
                variant="soft"
                text="A beginner studio guiding you from **visual clarity and hierarchy** to **Figma workflow** and real **digital interfaces**."
              />
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/hub" variant="cobalt" size="lg">
                <span>Start Exploring</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/design-guide" variant="secondary" size="lg">
                <Sparkles size={17} aria-hidden="true" />
                <span>3 Core Principles</span>
              </Button>
              <Button to="/figma" variant="secondary" size="lg">
                <Layers size={17} aria-hidden="true" />
                <span>Figma Guide</span>
              </Button>
            </div>

            {completedCount > 0 && (
              <p className="mt-5 font-display text-xs font-semibold text-muted tabular-nums">
                Saved Progress: {completedCount}/7 Modules Completed
              </p>
            )}
          </div>

          {/* Architectural Reference Metadata Strip */}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-border-subtle pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-muted">Project Name</dt>
              <dd className="mt-1 font-display text-sm font-bold text-ink">
                Design to UI/UX
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Presented By</dt>
              <dd className="mt-1 font-display text-sm font-bold text-ink">
                Blakk
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Presented To</dt>
              <dd className="mt-1 font-display text-sm font-bold text-ink">
                Informatics Student
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Edition / Year</dt>
              <dd className="mt-1 font-display text-sm font-bold text-ink">
                2026
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. CURRICULUM MODULES — 7 NUMBERED CARDS */}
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CHAPTERS.map((chapter) => (
              <Link
                key={chapter.id}
                to={`/learn/${chapter.id}`}
                className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-elevated p-5 text-ink no-underline transition-colors duration-150 hover:border-brand-magenta"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-brand-magenta">
                      {chapter.number}
                    </span>
                    <span className="font-display text-xs font-medium text-muted tabular-nums">
                      {chapter.durationMinutes} min
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink group-hover:text-brand-magenta">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-3 text-xs font-semibold text-ink group-hover:text-brand-magenta">
                  <span>Start Module</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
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

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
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
            ].map((step) => (
              <motion.div
                key={step.num}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.15 }}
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
          </div>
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
                Pelajari tiga pilar utama yang menjadi pondasi setiap produk digital: harmoni warna, keterbacaan huruf, dan keteraturan tata letak.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/design-guide" variant="cobalt">
                <Sparkles size={15} aria-hidden="true" />
                <span>Buka Design Guide</span>
              </Button>
              <Button to="/lab" variant="secondary">
                <Sliders size={15} aria-hidden="true" />
                <span>Interactive Lab</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Link
              to="/design-guide"
              className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-7 text-ink no-underline transition-colors duration-150 hover:border-brand-magenta"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Badge tone="orange">Pilar 01</Badge>
                  <Palette size={18} className="text-brand-orange" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight group-hover:text-brand-magenta">
                  Teori Warna &amp; 60-30-10
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Kuasai roda warna 12 segmen, harmoni komplementer, dan aturan 60-30-10 untuk tombol CTA yang memandu aksi pengguna.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 font-display text-xs font-semibold text-brand-magenta">
                <span>Pelajari Teori Warna</span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
            </Link>

            <Link
              to="/design-guide"
              className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-7 text-ink no-underline transition-colors duration-150 hover:border-brand-magenta"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Badge tone="cobalt">Pilar 02</Badge>
                  <Type size={18} className="text-brand-magenta" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight group-hover:text-brand-magenta">
                  Tipografi &amp; Skala Modular
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Seni menyusun hierarki teks yang nyaman dibaca, aturan line-height, batas panjang baris (measure), dan kombinasi font.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 font-display text-xs font-semibold text-brand-magenta">
                <span>Pelajari Tipografi</span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
            </Link>

            <Link
              to="/design-guide"
              className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-7 text-ink no-underline transition-colors duration-150 hover:border-brand-magenta"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Badge tone="dark">Pilar 03</Badge>
                  <GridIcon size={18} className="text-ink" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight group-hover:text-brand-magenta">
                  Sistem Grid 8pt &amp; Spasial
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Struktur tata letak responsif, anatomi Margin, Padding, dan Gutter agar elemen antarmuka tidak saling bertabrakan.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 font-display text-xs font-semibold text-brand-magenta">
                <span>Pelajari Grid &amp; Ruang</span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. QUICK WORKSHOP LAUNCHBAND */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-dark bg-dark p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-display text-xs font-semibold text-brand-orange">
                Class &amp; Self-Study
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Everything Runs Right Here in One Shared Studio
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-on-dark-muted">
                <HighlightText
                  variant="dark"
                  text="Pelajari 7 modul pembelajaran, kuasai **3 Core Principles**, uji **interactive sandboxes**, dan bangun desain nyata di **Figma**."
                />
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/design-guide" variant="cobalt">
                <Sparkles size={16} aria-hidden="true" />
                <span>Buka Design Guide</span>
              </Button>
              <Link
                to="/figma"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2A2928] bg-[#20201F] px-5 py-2.5 font-display text-sm font-semibold text-white no-underline transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <Layers size={16} aria-hidden="true" />
                <span>Figma Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
