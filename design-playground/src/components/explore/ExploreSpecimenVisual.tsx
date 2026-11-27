import { type ExploreStudy } from '../../content/explore/exploreStudies';

interface ExploreSpecimenVisualProps {
  study: ExploreStudy;
  mode?: 'clean' | 'grid' | 'hierarchy' | 'color';
  interactive?: boolean;
}

/**
 * Renders either the authentic reference image or a high-craft coded editorial specimen,
 * with optional live X-Ray breakdown overlays (Grid, Hierarchy Zones, Color Map).
 */
export function ExploreSpecimenVisual({
  study,
  mode = 'clean',
  interactive = false,
}: ExploreSpecimenVisualProps) {
  const renderArtwork = () => {
    switch (study.visualKind) {
      case 'swiss-poster':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-[#EDEEF0] p-5 sm:p-6 text-ink select-none">
            <div className="flex items-start justify-between border-b border-ink/15 pb-3">
              <span className="font-mono text-[10px] font-bold tracking-tight text-ink">
                A3 · 297×420MM
              </span>
              <span className="font-mono text-[10px] font-semibold text-muted">
                12-COL SWISS GRID
              </span>
            </div>

            <div className="my-auto py-3">
              <p className="font-poppins text-2xl sm:text-3xl font-extrabold leading-[0.95] tracking-[-0.04em] text-ink">
                CREATIVE
                <br />
                FREQUENCY
              </p>
              <div className="mt-4 flex items-center gap-4">
                <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full bg-brand-magenta" />
                <div className="space-y-1 font-mono text-[9.5px] leading-snug text-muted-surface">
                  <p className="font-bold text-ink">VISUAL THINKING</p>
                  <p>TO DIGITAL INTERFACE</p>
                  <p>STUDIO SERIES · 2026</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-ink/15 pt-3 font-mono text-[9px] text-muted-surface">
              <span>09:00 – 16:30</span>
              <span className="text-center">DESIGN LAB</span>
              <span className="text-right font-bold text-ink">NO. 01</span>
            </div>
          </div>
        );

      case 'type-specimen':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-white p-5 sm:p-6 text-ink select-none">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold text-brand-magenta">
                04 · TYPE SCALE
              </span>
              <span className="rounded-full bg-brand-magenta px-2.5 py-0.5 font-mono text-[9px] font-bold text-white">
                1.250 RATIO
              </span>
            </div>

            <div className="my-auto space-y-3 py-2">
              <h4 className="font-poppins text-2xl sm:text-[1.75rem] font-black leading-[1.02] tracking-[-0.03em] text-ink">
                Stories in
                <br />
                Motion.
              </h4>
              <div className="space-y-1 border-l-2 border-ink/20 pl-3 font-mono text-[9.5px] leading-relaxed text-muted">
                <p>DISPLAY: 36PX / -0.03EM</p>
                <p>BODY: 16PX / LINE 145%</p>
                <p>MEASURE: 45–60CH OPTIMAL</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border-subtle pt-3">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-8 rounded-full bg-brand-magenta" />
                <span className="h-1.5 w-4 rounded-full bg-border-strong" />
                <span className="h-1.5 w-2 rounded-full bg-border-subtle" />
              </div>
              <span className="font-mono text-[9px] text-muted">HIERARCHY</span>
            </div>
          </div>
        );

      case 'color-ratio':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-[#C26707] p-5 sm:p-6 text-white select-none">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold text-white/90">
                03 · RATIO
              </span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[9px] font-bold text-white">
                60-30-10
              </span>
            </div>

            <div className="my-auto flex flex-col items-center justify-center py-3">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/60 bg-black/20">
                <div className="text-center">
                  <span className="block font-display text-xl font-black tracking-tight">
                    4.5:1
                  </span>
                  <span className="font-mono text-[8.5px] text-white/80">
                    WCAG AA
                  </span>
                </div>
              </div>
              <span className="mt-3 font-mono text-[10px] font-semibold text-white/90">
                Calibrated Luminance
              </span>
            </div>

            <div className="border-t border-white/20 pt-3">
              <p className="font-display text-xs font-bold">Hue &amp; Contrast</p>
              <p className="font-mono text-[9px] text-white/75">
                Accessible Saturated Surface
              </p>
            </div>
          </div>
        );

      case 'asymmetric-spread':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-white p-5 sm:p-6 text-ink select-none">
            <div className="grid grid-cols-12 gap-3 h-full">
              <div className="col-span-8 flex flex-col justify-between pr-2">
                <div>
                  <span className="font-mono text-[9px] font-bold text-brand-magenta">
                    68% ANCHOR SPAN
                  </span>
                  <h4 className="mt-2 font-editorial-serif text-2xl sm:text-3xl leading-[0.98] text-ink">
                    Order meets <span className="italic">expressive</span> space.
                  </h4>
                </div>
                <div className="mt-3 flex-1 rounded-xl bg-dark p-3.5 text-white flex flex-col justify-between min-h-[90px]">
                  <span className="font-mono text-[8.5px] text-on-dark-muted">
                    CONTRAST MASS
                  </span>
                  <span className="font-display text-xs font-bold">
                    Asymmetric Counterweight
                  </span>
                </div>
              </div>
              <div className="col-span-4 flex flex-col justify-between border-l border-border-subtle pl-3">
                <div className="space-y-1.5 font-mono text-[8.5px] text-muted">
                  <p className="font-bold text-ink">32% RAIL</p>
                  <p>COLS 9–12</p>
                  <p>BREATHING SPACE</p>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1 w-full rounded-full bg-brand-magenta" />
                  <p className="font-mono text-[8px] text-muted">FIG. 07</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'spectral-grid':
        return (
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#18181B] p-5 text-white select-none">
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold text-white/85">
                05 · RHYTHM
              </span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[9px] font-bold">
                8PT STEP
              </span>
            </div>

            <div className="absolute inset-0 z-0">
              <svg
                viewBox="0 0 240 320"
                className="h-full w-full object-cover"
                fill="none"
                aria-hidden="true"
              >
                <rect width="240" height="320" fill="#18181B" />
                <path d="M-40 290 L200 -30 L226 -30 L-14 290 Z" fill="#3B82F6" opacity="0.92" />
                <path d="M-14 290 L226 -30 L252 -30 L12 290 Z" fill="#10B981" opacity="0.95" />
                <path d="M12 290 L252 -30 L278 -30 L38 290 Z" fill="#F59E0B" opacity="0.92" />
                <path d="M38 290 L278 -30 L304 -30 L64 290 Z" fill="#EF4444" opacity="0.88" />
                <path d="M64 290 L304 -30 L330 -30 L90 290 Z" fill="#684AFF" opacity="0.9" />
              </svg>
            </div>

            <div className="relative z-10 -mx-5 -mb-5 border-t border-white/20 bg-black/75 p-4">
              <p className="font-display text-xs font-bold">Spectral Cadence</p>
              <p className="font-mono text-[9px] text-white/75">
                Uniform 16px interval repetition
              </p>
            </div>
          </div>
        );

      case 'image':
      default:
        return study.imageSrc ? (
          <img
            src={study.imageSrc}
            alt={study.imageAlt ?? study.title}
            loading="lazy"
            draggable={false}
            className={`h-full w-full object-cover select-none ${
              interactive ? 'transition-transform duration-500 group-hover:scale-[1.03]' : ''
            }`}
          />
        ) : null;
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {renderArtwork()}

      {/* X-RAY MODE 1: ARCHITECTURAL GRID OVERLAY */}
      {mode === 'grid' && (
        <div
          className="pointer-events-none absolute inset-0 z-20 p-4"
          aria-hidden="true"
        >
          <div
            className="grid h-full w-full gap-1.5 border border-brand-magenta/60 bg-brand-magenta/[0.04] p-2"
            style={{
              gridTemplateColumns: `repeat(${Math.min(study.gridSpec.columns, 12)}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: Math.min(study.gridSpec.columns, 12) }).map(
              (_, i) => (
                <div
                  key={i}
                  className="h-full border-x border-brand-magenta/35 bg-brand-magenta/[0.08]"
                />
              )
            )}
          </div>
          <span className="absolute bottom-2 right-2 rounded-md bg-dark/90 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
            {study.gridSpec.columns} cols · {study.gridSpec.gutterPx}px gutter
          </span>
        </div>
      )}

      {/* X-RAY MODE 2: HIERARCHY SCAN ZONES */}
      {mode === 'hierarchy' && (
        <div className="pointer-events-none absolute inset-0 z-20 bg-black/25">
          {study.hierarchySpec.zones.map((zone) => (
            <div
              key={zone.order}
              style={{
                top: `${zone.topPercent}%`,
                left: `${zone.leftPercent}%`,
                width: `${zone.widthPercent}%`,
                height: `${zone.heightPercent}%`,
              }}
              className="absolute rounded-lg border-2 border-brand-magenta bg-brand-magenta/15"
            >
              <span className="inline-flex items-center gap-1 rounded-br-md rounded-tl-md bg-brand-magenta px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                #{zone.order} {zone.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* X-RAY MODE 3: COLOR PROPORTION OVERLAY */}
      {mode === 'color' && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/15 to-transparent p-4">
          <div className="rounded-xl border border-white/20 bg-black/85 p-3 text-white">
            <p className="font-mono text-[10px] font-bold text-white/80 mb-2">
              {study.colorSpec.rule}
            </p>
            <div className="flex h-4 w-full overflow-hidden rounded-md border border-white/20">
              {study.colorSpec.swatches.map((sw) => (
                <div
                  key={sw.hex}
                  style={{
                    width: `${sw.sharePercent}%`,
                    backgroundColor: sw.hex,
                  }}
                  title={`${sw.name} (${sw.sharePercent}%)`}
                />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {study.colorSpec.swatches.map((sw) => (
                <span
                  key={sw.hex}
                  className="inline-flex items-center gap-1 font-mono text-[9.5px] text-white/90"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-white/30"
                    style={{ backgroundColor: sw.hex }}
                  />
                  {sw.hex} ({sw.sharePercent}%)
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
