import { useEffect, useState } from 'react';
import {
  Check,
  Eye,
  Grid as GridIcon,
  Layers,
  Palette,
  X,
} from 'lucide-react';
import { type ExploreStudy } from '../../content/explore/exploreStudies';
import { ExploreSpecimenVisual } from './ExploreSpecimenVisual';

type OverlayMode = 'clean' | 'grid' | 'hierarchy' | 'color';

interface ExploreBreakdownModalProps {
  study: ExploreStudy;
  onClose: () => void;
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
}: ExploreBreakdownModalProps) {
  const [overlayMode, setOverlayMode] = useState<OverlayMode>('clean');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    setOverlayMode('clean');
  }, [study.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-3xl border border-border-subtle bg-elevated shadow-[0_24px_64px_rgba(10,10,10,0.16)] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-canvas px-5 py-3.5 sm:px-7">
          <span className="font-display text-xs font-semibold text-brand-magenta">
            {study.categoryLabel}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close breakdown inspector"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-dark text-white hover:bg-brand-magenta transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>

        {/* Minimalist Two-Column Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[84dvh] overflow-y-auto">
          {/* LEFT: INTERACTIVE SPECIMEN + 4 X-RAY MODE BUTTONS */}
          <div className="lg:col-span-6 bg-canvas p-5 sm:p-8 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-border-subtle">
            <div className="mb-5 flex flex-wrap items-center justify-center gap-1.5">
              {OVERLAY_MODES.map((m) => {
                const Icon = m.icon;
                const active = overlayMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setOverlayMode(m.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-magenta text-white'
                        : 'border border-border-subtle bg-elevated text-ink hover:border-brand-magenta'
                    }`}
                  >
                    <Icon size={12} aria-hidden="true" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              className={`w-full max-w-sm overflow-hidden rounded-2xl border border-black/10 bg-elevated ${study.aspectClass}`}
            >
              <ExploreSpecimenVisual study={study} mode={overlayMode} />
            </div>
          </div>

          {/* RIGHT: MINIMALIST EDITORIAL SUMMARY */}
          <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-center">
            <h2
              id="explore-modal-title"
              className="font-poppins text-2xl sm:text-[1.85rem] font-bold tracking-[-0.03em] leading-[1.12] text-ink"
            >
              {study.title}
            </h2>

            <p className="mt-3 font-sans text-sm sm:text-[15px] leading-[1.65] text-ink/75 max-w-[44ch]">
              {study.curiosityHook}
            </p>

            {/* Clean Typographic Specs */}
            <dl className="mt-7 border-t border-border-subtle pt-5 space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-display text-xs font-semibold text-muted">
                  Grid
                </dt>
                <dd className="text-right font-sans text-xs sm:text-sm font-medium text-ink">
                  {study.gridSpec.columns} columns · {study.gridSpec.rhythm}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-display text-xs font-semibold text-muted">
                  Typography
                </dt>
                <dd className="text-right font-sans text-xs sm:text-sm font-medium text-ink">
                  {study.typographySpec.displayFont} + {study.typographySpec.bodyFont}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-display text-xs font-semibold text-muted">
                  Balance
                </dt>
                <dd className="text-right font-sans text-xs sm:text-sm font-medium text-ink">
                  {study.compositionSpec.balance}
                </dd>
              </div>
            </dl>

            {/* Minimal Color Palette Strip (Click to Copy Hex) */}
            <div className="mt-6">
              <span className="font-display text-xs font-semibold text-muted block mb-2.5">
                Palette · {study.colorSpec.rule}
              </span>
              <div className="flex flex-wrap gap-2">
                {study.colorSpec.swatches.map((sw) => {
                  const isCopied = copiedHex === sw.hex;
                  return (
                    <button
                      key={sw.hex}
                      type="button"
                      onClick={() => handleCopyHex(sw.hex)}
                      title={`Copy ${sw.hex} (${sw.role})`}
                      className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-canvas px-3 py-1.5 hover:border-brand-magenta transition-colors cursor-pointer"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span className="font-sans text-xs font-medium text-ink tabular-nums">
                        {isCopied ? 'Copied' : sw.hex}
                      </span>
                      {isCopied && (
                        <Check size={12} className="text-emerald-600" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
