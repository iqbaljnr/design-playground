import { useState } from 'react';
import { Layers, Sparkles } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'accent';
type ButtonSize = 'sm' | 'md' | 'lg';
type SurfaceToken = 'light' | 'dark';

export function WorkshopDesignSystemLab() {
  const [variant, setVariant] = useState<ButtonVariant>('primary');
  const [size, setSize] = useState<ButtonSize>('md');
  const [surface, setSurface] = useState<SurfaceToken>('light');
  const [radius, setRadius] = useState<number>(999);
  const [buttonText, setButtonText] = useState<string>('Publish Component');

  const padMap: Record<ButtonSize, { px: number; py: number; font: number; label: string }> = {
    sm: { px: 16, py: 8, font: 12, label: '16px / 8px' },
    md: { px: 24, py: 12, font: 14, label: '24px / 12px' },
    lg: { px: 32, py: 15, font: 15, label: '32px / 15px' },
  };

  const activePad = padMap[size];

  const getButtonStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      paddingLeft: activePad.px,
      paddingRight: activePad.px,
      paddingTop: activePad.py,
      paddingBottom: activePad.py,
      fontSize: activePad.font,
      borderRadius: radius,
    };

    if (variant === 'primary') {
      return surface === 'light'
        ? { ...base, backgroundColor: '#0A0A0A', color: '#FFFFFF', border: '1px solid #0A0A0A' }
        : { ...base, backgroundColor: '#FFFFFF', color: '#0A0A0A', border: '1px solid #FFFFFF' };
    }
    if (variant === 'accent') {
      return { ...base, backgroundColor: '#684AFF', color: '#FFFFFF', border: '1px solid #684AFF' };
    }
    return surface === 'light'
      ? { ...base, backgroundColor: '#FFFFFF', color: '#0A0A0A', border: '1px solid #C5C7CD' }
      : { ...base, backgroundColor: '#1E2026', color: '#FFFFFF', border: '1px solid #3A3D47' };
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-elevated">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-surface px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Layers size={15} className="text-brand-magenta" aria-hidden="true" />
          <span className="font-display text-sm font-bold text-ink">
            Interactive Component Variants &amp; Design System Token Inspector
          </span>
        </div>
        <span className="font-mono text-[11px] font-semibold text-muted">
          LIVE MASTER COMPONENT SYNC
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Variant & Token Controls */}
        <div className="space-y-4 border-b border-border-subtle p-5 lg:col-span-5 lg:border-r lg:border-b-0">
          <div>
            <label
              htmlFor="ws-btn-label"
              className="mb-1.5 block font-display text-xs font-bold text-ink"
            >
              Instance Text (Test Auto Layout Hug)
            </label>
            <input
              id="ws-btn-label"
              type="text"
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
              className="w-full rounded-lg border border-border-strong bg-canvas px-3 py-2 text-sm text-ink"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="mb-1.5 block font-display text-xs font-bold text-ink">
                Variant Property
              </span>
              <div className="flex flex-col gap-1.5">
                {(['primary', 'accent', 'secondary'] as ButtonVariant[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`rounded-lg border px-3 py-1.5 text-left font-display text-xs font-semibold capitalize cursor-pointer ${
                      variant === v
                        ? 'border-dark bg-dark text-white'
                        : 'border-border-subtle bg-canvas text-ink hover:border-brand-magenta'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block font-display text-xs font-bold text-ink">
                Size &amp; Surface Token
              </span>
              <div className="grid grid-cols-3 gap-1 mb-2">
                {(['sm', 'md', 'lg'] as ButtonSize[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-lg border py-1.5 font-mono text-xs font-bold uppercase cursor-pointer ${
                      size === s
                        ? 'border-brand-magenta bg-brand-magenta text-white'
                        : 'border-border-subtle bg-canvas text-ink'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {(['light', 'dark'] as SurfaceToken[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSurface(t)}
                    className={`rounded-lg border py-1.5 font-display text-xs font-semibold capitalize cursor-pointer ${
                      surface === t
                        ? 'border-dark bg-dark text-white'
                        : 'border-border-subtle bg-canvas text-ink'
                    }`}
                  >
                    {t} Mode
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold text-ink">
              <label htmlFor="ws-radius-slider">Master Corner Radius Token</label>
              <span className="font-mono tabular-nums text-muted">
                {radius >= 999 ? 'Pill (999px)' : `${radius}px`}
              </span>
            </div>
            <input
              id="ws-radius-slider"
              type="range"
              min={4}
              max={28}
              step={4}
              value={radius >= 999 ? 28 : radius}
              onChange={(e) => {
                const val = Number(e.target.value);
                setRadius(val >= 28 ? 999 : val);
              }}
              className="w-full"
            />
          </div>
        </div>

        {/* Right: Synced Canvas Preview */}
        <div
          className={`flex flex-col justify-between p-6 lg:col-span-7 transition-colors ${
            surface === 'light' ? 'bg-[#FCFCFC] text-[#0A0A0A]' : 'bg-[#0A0A0A] text-white'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold opacity-70">
              CANVAS · SYNCED INSTANCES (2)
            </span>
            <span className="rounded-full border border-current/20 px-2.5 py-0.5 font-mono text-[10px]">
              Pad {activePad.label}
            </span>
          </div>

          <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            {/* Master Component Box */}
            <div
              className={`rounded-2xl border-2 border-dashed p-5 flex flex-col items-start gap-3 ${
                surface === 'light'
                  ? 'border-[#684AFF]/60 bg-white'
                  : 'border-[#A896FF]/60 bg-[#14161A]'
              }`}
            >
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#684AFF]">
                <Sparkles size={11} /> MASTER COMPONENT
              </span>
              <button
                type="button"
                style={getButtonStyle()}
                className="font-display font-semibold transition-all duration-150 cursor-default"
              >
                {buttonText || 'Button Label'}
              </button>
              <span className="font-mono text-[10px] opacity-65">
                Token: btn.{variant}.{size}
              </span>
            </div>

            {/* Instance Inside Real Card */}
            <div
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-3 ${
                surface === 'light'
                  ? 'border-[#DCDDE1] bg-white'
                  : 'border-[#272A33] bg-[#14161A]'
              }`}
            >
              <div>
                <span className="font-mono text-[10px] opacity-60">CARD INSTANCE</span>
                <h4 className="mt-1 font-display text-sm font-bold">
                  Synced Across Screens
                </h4>
                <p className="mt-1 text-xs opacity-70 leading-relaxed">
                  Edit the master radius or text once — every card instance updates automatically.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  style={getButtonStyle()}
                  className="font-display font-semibold transition-all duration-150 cursor-default"
                >
                  {buttonText || 'Button Label'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-current/10 pt-3 font-mono text-[11px] opacity-75">
            <span>Surface: {surface === 'light' ? '#FCFCFC' : '#0A0A0A'}</span>
            <span>Accent Token: #684AFF</span>
            <span>Cadence: 8pt</span>
          </div>
        </div>
      </div>
    </div>
  );
}
