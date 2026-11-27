import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Sliders } from 'lucide-react';

type SpacingPreset = 'dense' | 'balanced' | 'airy';

const SPACING_CONFIG: Record<
  SpacingPreset,
  { label: string; padding: number; gap: number; note: string }
> = {
  dense: {
    label: 'Compact (12px)',
    padding: 12,
    gap: 10,
    note: 'Tight density — quick scanning, higher cognitive load.',
  },
  balanced: {
    label: 'Balanced (24px)',
    padding: 24,
    gap: 18,
    note: '8pt editorial cadence — calm structure and clear hierarchy.',
  },
  airy: {
    label: 'Airy (40px)',
    padding: 36,
    gap: 28,
    note: 'Generous negative space — luxury focus and low friction.',
  },
};

export function HomeFeaturedExperiment() {
  const [headlineSize, setHeadlineSize] = useState<number>(36);
  const [columns, setColumns] = useState<1 | 2 | 3>(2);
  const [spacing, setSpacing] = useState<SpacingPreset>('balanced');
  const [showGrid, setShowGrid] = useState<boolean>(true);

  const sp = SPACING_CONFIG[spacing];

  return (
    <div className="overflow-hidden rounded-3xl border border-border-subtle bg-elevated">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Instant Tactile Controls */}
        <div className="flex flex-col justify-between border-b border-border-subtle bg-surface/65 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-brand-magenta">
                <Sliders size={12} aria-hidden="true" />
                LIVE MINI-EXPERIMENT
              </span>
              <h3 className="mt-2 font-poppins text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-[1.12] text-ink">
                Feel how spacing, type scale, and grids reshape clarity.
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-muted-surface">
                Drag a slider or switch columns right here — no setup required.
              </p>
            </div>

            {/* 1. Typography Scale Slider */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-ink">
                <label htmlFor="home-exp-type">Headline Font Size</label>
                <span className="font-mono tabular-nums text-brand-magenta">
                  {headlineSize}px
                </span>
              </div>
              <input
                id="home-exp-type"
                type="range"
                min={24}
                max={48}
                step={2}
                value={headlineSize}
                onChange={(e) => setHeadlineSize(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {/* 2. Spacing Rhythm Toggle */}
            <div>
              <span className="mb-1.5 block text-xs font-semibold text-ink">
                Spatial Breathing Room
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {(['dense', 'balanced', 'airy'] as SpacingPreset[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSpacing(key)}
                    className={`rounded-xl border px-2 py-2 font-display text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                      spacing === key
                        ? 'border-dark bg-dark text-white'
                        : 'border-border-strong bg-elevated text-ink hover:border-brand-magenta'
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 font-mono text-[10.5px] text-muted">
                {sp.note}
              </p>
            </div>

            {/* 3. Layout Columns + Grid Overlay */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-ink">
                  Layout Columns
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {([1, 2, 3] as const).map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setColumns(col)}
                      className={`rounded-lg border py-1.5 font-mono text-xs font-bold cursor-pointer ${
                        columns === col
                          ? 'border-brand-magenta bg-brand-magenta text-white'
                          : 'border-border-strong bg-elevated text-ink'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-ink">
                  Grid Guides
                </span>
                <button
                  type="button"
                  onClick={() => setShowGrid((prev) => !prev)}
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border py-1.5 font-display text-xs font-semibold cursor-pointer ${
                    showGrid
                      ? 'border-dark bg-dark text-white'
                      : 'border-border-strong bg-elevated text-ink'
                  }`}
                >
                  {showGrid ? <Eye size={13} /> : <EyeOff size={13} />}
                  <span>{showGrid ? 'Visible' : 'Hidden'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-border-subtle">
            <Link
              to="/lab"
              className="inline-flex w-full items-center justify-between rounded-full bg-dark px-5 py-2.5 font-display text-xs sm:text-sm font-semibold text-white no-underline hover:bg-brand-magenta transition-colors"
            >
              <span>Open Full Playground (4 Labs)</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Real-Time Morphing Canvas */}
        <div className="bg-canvas p-5 sm:p-8 lg:col-span-7 flex items-center justify-center">
          <div
            style={{ padding: sp.padding }}
            className={`w-full rounded-2xl border border-border-strong bg-elevated transition-all duration-200 ${
              showGrid ? 'playground-grid-bg' : ''
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
              <span className="font-mono text-[10px] font-bold text-brand-magenta">
                SPECIMEN · {columns}-COL · {sp.label.toUpperCase()}
              </span>
              <span className="font-mono text-[10px] text-muted tabular-nums">
                H1 {headlineSize}px / Gap {sp.gap}px
              </span>
            </div>

            <h4
              style={{
                fontSize: headlineSize,
                lineHeight: 1.06,
              }}
              className="font-poppins font-bold tracking-[-0.03em] text-ink transition-[font-size] duration-150"
            >
              Clarity begins with space.
            </h4>

            <div
              style={{
                marginTop: sp.gap,
                gap: sp.gap,
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              }}
              className="grid transition-all duration-200"
            >
              {[
                { num: '01', title: 'Contrast', text: 'Separate primary focal weight from quiet metadata.' },
                { num: '02', title: 'Rhythm', text: 'Consistent gutters let scanning feel effortless.' },
                { num: '03', title: 'Intent', text: 'Every pixel guides the viewer toward action.' },
              ].map((card) => (
                <div
                  key={card.num}
                  style={{ padding: Math.max(12, Math.round(sp.padding * 0.65)) }}
                  className={`rounded-xl border border-border-subtle bg-surface/80 transition-all duration-200 ${
                    showGrid ? 'outline-1 outline-dashed outline-brand-magenta/45 outline-offset-2' : ''
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold text-brand-magenta">
                    {card.num}
                  </span>
                  <p className="mt-1 font-display text-sm font-bold text-ink">
                    {card.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-surface">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
