import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Grid as GridIcon,
  Layers,
  Palette,
  Sparkles,
  Type,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { HeroSpatialRoom } from '../components/home/HeroSpatialRoom';

export function Home() {
  return (
    <PageContainer>
      {/* 1. SIGNATURE HERO — 3D SPATIAL GALLERY STUDIO ROOM (FULL SCREEN BLEED) */}
      <section className="relative w-full overflow-hidden border-b border-border-subtle bg-canvas min-h-[calc(100dvh-64px)] flex flex-col justify-center py-2 sm:py-4">
        <HeroSpatialRoom />
      </section>

      {/* 2. PLATFORM OVERVIEW / THE 3 CORE PILLARS HEADER */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-1 text-xs font-semibold text-ink shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" aria-hidden="true" />
              <span>Platform Preview</span>
              <span className="text-border-strong" aria-hidden="true">/</span>
              <span className="font-mono text-muted">What We Offer</span>
            </div>

            <h2 className="mt-4 font-editorial-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-ink">
              Three Pillars of Interface Craft
            </h2>

            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-muted font-normal max-w-2xl mx-auto">
              A comprehensive toolkit created for beginners and informatics students. Explore our structured curriculum, foundational design rules, and hands-on Figma workshops.
            </p>
          </div>

          {/* 3 PREVIEWS: MODULES, DESIGN GUIDE, FIGMA GUIDE */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* PILLAR 1: INTERACTIVE LEARNING MODULES PREVIEW */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-elevated p-6 sm:p-7 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface border border-border-subtle text-brand-magenta">
                      <BookOpen size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-brand-magenta">Track 01</span>
                      <p className="text-xs font-medium text-muted">Curriculum</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-ink border border-border-subtle">
                    07 Modules
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                  Learning Modules
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                  A 7-chapter roadmap moving step-by-step from graphic deconstruction to functional digital interface components.
                </p>

                {/* Curated Preview Element */}
                <div className="mt-6 rounded-2xl border border-border-subtle bg-surface p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
                    <span>Curriculum Structure</span>
                    <span className="text-brand-magenta font-mono font-bold">2 Phases</span>
                  </div>

                  <div className="rounded-xl border border-border-subtle bg-elevated p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-ink">Phase 01 · Visual Foundations</span>
                      <span className="font-mono text-[10px] text-muted">Modules 01–05</span>
                    </div>
                    <p className="text-[11px] text-muted leading-relaxed">
                      Deconstruct posters, master 60-30-10 color rules, typographic hierarchy &amp; 8pt spacing.
                    </p>
                  </div>

                  <div className="rounded-xl border border-border-subtle bg-elevated p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-ink">Phase 02 · Interface Engineering</span>
                      <span className="font-mono text-[10px] text-muted">Modules 06–07</span>
                    </div>
                    <p className="text-[11px] text-muted leading-relaxed">
                      Build responsive frames, auto layout button states, and digital hero sections in Figma.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="rounded-md bg-canvas px-2 py-0.5 text-[10px] font-medium text-muted border border-border-subtle">Visual Thinking</span>
                    <span className="rounded-md bg-canvas px-2 py-0.5 text-[10px] font-medium text-muted border border-border-subtle">Color Wheel</span>
                    <span className="rounded-md bg-canvas px-2 py-0.5 text-[10px] font-medium text-muted border border-border-subtle">Typography</span>
                    <span className="rounded-md bg-canvas px-2 py-0.5 text-[10px] font-medium text-muted border border-border-subtle">Auto Layout</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-border-subtle">
                <Link
                  to="/hub"
                  className="group inline-flex w-full items-center justify-between rounded-xl bg-surface px-4 py-3 font-display text-sm font-semibold text-ink border border-border-subtle transition-colors hover:border-brand-magenta hover:text-brand-magenta hover:bg-elevated"
                >
                  <span>Explore All 7 Modules</span>
                  <ArrowRight size={16} className="text-muted group-hover:text-brand-magenta group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            {/* PILLAR 2: DESIGN GUIDE & FOUNDATIONS PREVIEW */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-elevated p-6 sm:p-7 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface border border-border-subtle text-brand-orange">
                      <Sparkles size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-brand-orange">Track 02</span>
                      <p className="text-xs font-medium text-muted">Foundations</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-ink border border-border-subtle">
                    03 Principles
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                  Design Guide
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                  The mathematical rulebook of digital UI: predictable color harmony, modular type scales, and 8pt spatial cadence.
                </p>

                {/* Curated Preview Element */}
                <div className="mt-6 rounded-2xl border border-border-subtle bg-surface p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
                    <span>3 Core Principles Preview</span>
                    <span className="text-brand-orange font-mono font-bold">Rulebook</span>
                  </div>

                  {/* Principle 01 Preview: 60-30-10 Color Bar */}
                  <div className="rounded-xl border border-border-subtle bg-elevated p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Palette size={13} className="text-brand-orange" aria-hidden="true" />
                        <span className="font-display text-xs font-bold text-ink">60-30-10 Color Theory</span>
                      </div>
                      <span className="font-mono text-[10px] text-muted">WCAG 4.5:1</span>
                    </div>
                    {/* Visual 60-30-10 Bar */}
                    <div className="flex h-4 w-full overflow-hidden rounded-md border border-border-subtle text-[9px] font-mono font-bold text-center leading-4 select-none">
                      <div className="w-[60%] bg-[#EDEEF0] text-muted border-r border-border-subtle">60% Canvas</div>
                      <div className="w-[30%] bg-[#0A0A0A] text-white border-r border-[#2A2A2A]">30% Ink</div>
                      <div className="w-[10%] bg-brand-magenta text-white">10%</div>
                    </div>
                  </div>

                  {/* Principle 02 Preview: Modular Typography */}
                  <div className="rounded-xl border border-border-subtle bg-elevated p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Type size={13} className="text-brand-magenta" aria-hidden="true" />
                        <span className="font-display text-xs font-bold text-ink">Modular Scale &amp; Type</span>
                      </div>
                      <span className="font-mono text-[10px] text-muted">1.250 Major Third</span>
                    </div>
                    <div className="flex items-baseline gap-2 pt-0.5 text-ink font-display">
                      <span className="text-base font-bold">H1 32px</span>
                      <span className="text-xs font-semibold text-muted">H2 24px</span>
                      <span className="text-[11px] text-muted">Body 16px</span>
                    </div>
                  </div>

                  {/* Principle 03 Preview: 8pt Grid */}
                  <div className="rounded-xl border border-border-subtle bg-elevated p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <GridIcon size={13} className="text-ink" aria-hidden="true" />
                        <span className="font-display text-xs font-bold text-ink">8pt Spatial Cadence</span>
                      </div>
                      <span className="font-mono text-[10px] text-muted">8px / 16px / 24px</span>
                    </div>
                    <p className="text-[11px] text-muted leading-relaxed">
                      Margin, padding &amp; gutter aligned to multiples of 8 for consistent rhythm.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-border-subtle">
                <Link
                  to="/design-guide"
                  className="group inline-flex w-full items-center justify-between rounded-xl bg-surface px-4 py-3 font-display text-sm font-semibold text-ink border border-border-subtle transition-colors hover:border-brand-magenta hover:text-brand-magenta hover:bg-elevated"
                >
                  <span>Open Design Guide</span>
                  <ArrowRight size={16} className="text-muted group-hover:text-brand-magenta group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            {/* PILLAR 3: FIGMA INTERFACE WORKSHOP PREVIEW */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-elevated p-6 sm:p-7 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface border border-border-subtle text-ink">
                      <Layers size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-ink">Track 03</span>
                      <p className="text-xs font-medium text-muted">Tool Mastery</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-ink border border-border-subtle">
                    06 Lessons
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                  Figma Guide
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                  Translate theory into practical software skills: canvas architecture, auto layout, component variants &amp; design tokens.
                </p>

                {/* Curated Preview Element */}
                <div className="mt-6 rounded-2xl border border-border-subtle bg-surface p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
                    <span>Key Capabilities Preview</span>
                    <span className="text-ink font-mono font-bold">Auto Layout</span>
                  </div>

                  {/* Core Tool Shortcuts */}
                  <div className="rounded-xl border border-border-subtle bg-elevated p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-ink">6 Essential Tools</span>
                      <span className="font-mono text-[10px] text-muted">Keycaps</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      <span className="rounded-md border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink">F Frame</span>
                      <span className="rounded-md border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink">T Text</span>
                      <span className="rounded-md border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink">R Shape</span>
                      <span className="rounded-md border border-border-subtle bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand-magenta">⇧A Auto Layout</span>
                    </div>
                  </div>

                  {/* Auto Layout Engine */}
                  <div className="rounded-xl border border-border-subtle bg-elevated p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-ink">Auto Layout Flex Mechanics</span>
                      <span className="font-mono text-[10px] text-muted">Padding &amp; Gap</span>
                    </div>
                    <p className="text-[11px] text-muted leading-relaxed">
                      Responsive frames that stretch and pack child elements cleanly without manual nudging.
                    </p>
                  </div>

                  {/* Component Architecture */}
                  <div className="rounded-xl border border-border-subtle bg-elevated p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-ink">Component Variants &amp; Tokens</span>
                      <span className="font-mono text-[10px] text-muted">Reusable UI</span>
                    </div>
                    <p className="text-[11px] text-muted leading-relaxed">
                      Define master buttons, badges, and card containers with structured variants and style bindings.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-border-subtle">
                <Link
                  to="/figma"
                  className="group inline-flex w-full items-center justify-between rounded-xl bg-surface px-4 py-3 font-display text-sm font-semibold text-ink border border-border-subtle transition-colors hover:border-brand-magenta hover:text-brand-magenta hover:bg-elevated"
                >
                  <span>Launch Figma Guide</span>
                  <ArrowRight size={16} className="text-muted group-hover:text-brand-magenta group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL WALKTHROUGH STRIP — HOW THE THREE PILLARS CONNECT */}
      <section className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border-subtle bg-elevated p-8 sm:p-10 shadow-2xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="font-mono text-xs font-bold text-brand-magenta">The Learning Flow</span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  How Everything Fits Together
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-muted">
                  Our materials are intentionally structured so you never get stuck. Learn the principle first, test it in interactive sandboxes, and assemble the final product in Figma.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:max-w-xl w-full">
                <div className="rounded-2xl border border-border-subtle bg-surface p-4">
                  <span className="font-mono text-xs font-bold text-brand-magenta">Step 01</span>
                  <h4 className="mt-1 font-display text-sm font-bold text-ink">Understand</h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">
                    Learn the 60-30-10 color math and modular typography rules.
                  </p>
                </div>
                <div className="rounded-2xl border border-border-subtle bg-surface p-4">
                  <span className="font-mono text-xs font-bold text-brand-orange">Step 02</span>
                  <h4 className="mt-1 font-display text-sm font-bold text-ink">Explore</h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">
                    Follow the 7 guided modules to analyze posters and interfaces.
                  </p>
                </div>
                <div className="rounded-2xl border border-border-subtle bg-surface p-4">
                  <span className="font-mono text-xs font-bold text-ink">Step 03</span>
                  <h4 className="mt-1 font-display text-sm font-bold text-ink">Implement</h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">
                    Build production components using Figma auto layout.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPACT MINIMALIST FINAL CTA BANNER */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 pb-16">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-border-subtle bg-elevated p-8 sm:p-10 text-center md:flex-row md:text-left shadow-2xs">
            <div className="max-w-xl">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                Ready to Start Your Design Journey?
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                Start from Chapter 01 or jump straight into the Design Guide and Figma workshop.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/learn/chapter-01" variant="cobalt">
                <span>Start Module 01</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
              <Button to="/design-guide" variant="secondary">
                <span>Design Guide</span>
              </Button>
              <Button to="/figma" variant="secondary">
                <span>Figma Workshop</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
