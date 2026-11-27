import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Eye,
  Grid as GridIcon,
  Layers,
  Palette,
  Sparkles,
  Type,
  X,
} from 'lucide-react';
import { type ExploreStudy } from '../../content/explore/exploreStudies';
import { ExploreSpecimenVisual } from './ExploreSpecimenVisual';

type OverlayMode = 'clean' | 'grid' | 'hierarchy' | 'color';

interface ExploreBreakdownModalProps {
  study: ExploreStudy;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const OVERLAY_MODES: Array<{
  id: OverlayMode;
  label: string;
  icon: typeof Eye;
}> = [
  { id: 'clean', label: 'Original', icon: Eye },
  { id: 'grid', label: 'Grid X-Ray', icon: GridIcon },
  { id: 'hierarchy', label: 'Hierarchy', icon: Layers },
  { id: 'color', label: 'Color Map', icon: Palette },
];

export function ExploreBreakdownModal({
  study,
  onClose,
  onPrev,
  onNext,
}: ExploreBreakdownModalProps) {
  const [overlayMode, setOverlayMode] = useState<OverlayMode>('clean');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    setOverlayMode('clean');
  }, [study.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onPrev, onNext]);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="explore-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl rounded-3xl border border-border-strong bg-elevated shadow-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-surface px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-dark px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
              Study {study.index}
            </span>
            <span className="font-display text-xs font-semibold text-brand-magenta">
              {study.categoryLabel}
            </span>
            <span className="text-border-strong hidden sm:inline">/</span>
            <span className="font-mono text-xs text-muted hidden sm:inline">
              {study.tags.join(' · ')}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous study"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-elevated text-ink hover:bg-canvas cursor-pointer"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next study"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-elevated text-ink hover:bg-canvas cursor-pointer"
            >
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close breakdown inspector"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-dark text-white hover:bg-black cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Two-Column Breakdown Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[84dvh] overflow-y-auto">
          {/* LEFT: INTERACTIVE SPECIMEN + X-RAY OVERLAY CONTROLS */}
          <div className="lg:col-span-5 bg-canvas p-5 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border-subtle">
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-muted">
                  Interactive X-Ray Inspector
                </span>
                <div className="flex flex-wrap gap-1">
                  {OVERLAY_MODES.map((m) => {
                    const Icon = m.icon;
                    const active = overlayMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setOverlayMode(m.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-display text-[11px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-brand-magenta text-white'
                            : 'border border-border-strong bg-elevated text-ink hover:border-brand-magenta'
                        }`}
                      >
                        <Icon size={11} aria-hidden="true" />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className={`mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-border-strong bg-elevated shadow-sm ${study.aspectClass}`}
              >
                <ExploreSpecimenVisual study={study} mode={overlayMode} />
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-border-subtle bg-elevated p-4">
              <span className="font-mono text-[10px] font-bold text-brand-magenta">
                WHY IT CATCHES THE EYE
              </span>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-ink">
                {study.curiosityHook}
              </p>
            </div>
          </div>

          {/* RIGHT: 5-PILLAR EDUCATIONAL DESIGN BREAKDOWN */}
          <div className="lg:col-span-7 p-5 sm:p-7 space-y-5">
            <div>
              <h2
                id="explore-modal-title"
                className="font-poppins text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-[1.12] text-ink"
              >
                {study.title}
              </h2>
              <p className="mt-2 font-sans text-sm text-muted-surface leading-relaxed">
                {study.subtitle}
              </p>
            </div>

            {/* Grid & Typography Breakdown Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-border-subtle bg-surface p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-ink">
                    <GridIcon size={14} className="text-brand-magenta" />
                    Grid Structure
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-muted">
                    {study.gridSpec.columns} cols · {study.gridSpec.rhythm}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-surface">
                  {study.gridSpec.summary}
                </p>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-surface p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-ink">
                    <Type size={14} className="text-brand-magenta" />
                    Typography
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-muted">
                    {study.typographySpec.scaleRatio}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-ink mb-1">
                  {study.typographySpec.displayFont} + {study.typographySpec.bodyFont}
                </p>
                <p className="text-xs leading-relaxed text-muted-surface">
                  {study.typographySpec.summary}
                </p>
              </div>
            </div>

            {/* Visual Hierarchy Scan Path */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-ink">
                  <Layers size={14} className="text-brand-magenta" />
                  Visual Hierarchy &amp; Scan Path
                </span>
                <span className="font-mono text-[10px] font-semibold text-brand-magenta">
                  {study.hierarchySpec.scanPattern}
                </span>
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {study.hierarchySpec.sequence.map((step, idx) => (
                  <li
                    key={step}
                    className="rounded-xl border border-border-subtle bg-elevated p-2.5 text-[11px] leading-relaxed text-ink"
                  >
                    <span className="font-mono text-[10px] font-bold text-brand-magenta block mb-0.5">
                      Step 0{idx + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Color System & Composition Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-border-subtle bg-surface p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-ink">
                    <Palette size={14} className="text-brand-orange" />
                    Color Breakdown
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    {study.colorSpec.rule}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {study.colorSpec.swatches.map((sw) => (
                    <button
                      key={sw.hex}
                      type="button"
                      onClick={() => handleCopyHex(sw.hex)}
                      className="flex w-full items-center justify-between rounded-lg border border-border-subtle bg-elevated px-2.5 py-1.5 text-left hover:border-brand-magenta transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-4 w-4 rounded-sm border border-black/15 shrink-0"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <span className="font-mono text-[11px] font-bold text-ink">
                          {sw.hex}
                        </span>
                        <span className="text-[11px] text-muted">{sw.role}</span>
                      </span>
                      <span className="text-muted">
                        {copiedHex === sw.hex ? (
                          <Check size={12} className="text-emerald-600" />
                        ) : (
                          <Copy size={12} />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-muted-surface">
                  {study.colorSpec.contrastNote}
                </p>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-surface p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-ink">
                      <Sparkles size={14} className="text-ink" />
                      Composition
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {study.compositionSpec.balance}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-surface">
                    {study.compositionSpec.summary}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-border-subtle">
                  <span className="font-mono text-[10px] font-bold text-muted block mb-1.5">
                    RELATED PRINCIPLES
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {study.relatedPrinciples.map((p) => (
                      <span
                        key={p}
                        className="rounded-full border border-border-strong bg-elevated px-2.5 py-0.5 text-[11px] font-medium text-ink"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Actionable Playground Handoff Banner */}
            <div className="rounded-2xl border border-brand-magenta/30 bg-[#EEECFF]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] font-bold text-[#4929D6]">
                  EXPERIMENT THIS PRINCIPLE
                </span>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-ink">
                  {study.playgroundTarget.promptHint}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {study.relatedModuleRoute && (
                  <Link
                    to={study.relatedModuleRoute.to}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-4 py-2 font-display text-xs font-semibold text-ink no-underline hover:border-dark"
                  >
                    <span>{study.relatedModuleRoute.label}</span>
                  </Link>
                )}
                <Link
                  to={`/lab?tool=${study.playgroundTarget.tool}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-dark px-5 py-2 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta transition-colors"
                >
                  <span>{study.playgroundTarget.ctaLabel}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
