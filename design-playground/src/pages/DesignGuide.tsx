import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Grid as GridIcon,
  Layers,
  Library,
  Palette,
  Sliders,
  Sparkles,
  Type,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { HighlightText } from '../components/ui/HighlightText';
import {
  CraftSlide07CorePrinciples,
  CraftSlide08GridDemo,
  CraftSlide09AnatomyDemo,
  CraftSlide09ColorDistributionDemo,
  CraftSlide13TypographySwitchboard,
  CraftSlide14ColorWheelDemo,
  CraftSlide16ContrastSwitchboard,
  CraftSlideTypographyDefinitionDemo,
} from '../components/mentor/CraftSlideDemos';

type GuideTab = 'all' | 'color' | 'typography' | 'grid';

const PRINCIPLE_TABS: Array<{
  id: GuideTab;
  number: string;
  title: string;
  subtitle: string;
  icon: typeof Palette;
}> = [
  {
    id: 'all',
    number: '00',
    title: '3 Core Pillars',
    subtitle: 'Overview of visual interface foundations',
    icon: Sparkles,
  },
  {
    id: 'color',
    number: '01',
    title: 'Color Theory',
    subtitle: 'Color wheel, 60-30-10 rule & WCAG contrast',
    icon: Palette,
  },
  {
    id: 'typography',
    number: '02',
    title: 'Typography',
    subtitle: 'Modular scale, readability & font pairing',
    icon: Type,
  },
  {
    id: 'grid',
    number: '03',
    title: 'Grid & Layout',
    subtitle: '8pt spatial grid, margins, padding & gutters',
    icon: GridIcon,
  },
];

export function DesignGuide() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get('tab');
  const initialTab: GuideTab =
    urlTab === 'color' || urlTab === 'typography' || urlTab === 'grid'
      ? urlTab
      : 'all';
  const [activeTab, setActiveTab] = useState<GuideTab>(initialTab);

  useEffect(() => {
    if (urlTab === 'color' || urlTab === 'typography' || urlTab === 'grid' || urlTab === 'all') {
      setActiveTab(urlTab);
    }
  }, [urlTab]);

  const selectTab = (tab: GuideTab) => {
    setActiveTab(tab);
    setSearchParams(tab === 'all' ? {} : { tab });
  };

  return (
    <PageContainer>
      {/* 1. HERO HEADER */}
      <section className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-1 text-xs font-semibold text-ink">
              <Library size={13} className="text-brand-magenta" aria-hidden="true" />
              <span className="font-mono">PRINCIPLES LIBRARY</span>
              <span className="text-border-strong">·</span>
              <span className="text-muted">Connected Knowledge Rules</span>
            </div>

            <h1 className="mt-4 font-poppins text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.09] tracking-[-0.032em] text-ink">
              Design Principles Library: Color, Typography &amp; Spatial Systems
            </h1>

            <p className="mt-3.5 font-sans text-sm sm:text-[15px] leading-[1.68] text-muted-surface max-w-2xl">
              <HighlightText
                variant="soft"
                text="Not isolated reference docs — every principle here connects directly to its **Learning Path lesson**, **Playground experiment**, and **Workshop build**."
              />
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
              <Button to="/playground" variant="cobalt">
                <Sliders size={15} aria-hidden="true" />
                <span>Test in Playground</span>
              </Button>
              <Button to="/hub" variant="secondary">
                <BookOpen size={15} aria-hidden="true" />
                <span>Open Learning Path</span>
              </Button>
              <Button to="/workshop" variant="secondary">
                <Layers size={15} aria-hidden="true" />
                <span>Apply in Workshop</span>
              </Button>
            </div>
          </div>

          {/* Principle Navigation Tabs */}
          <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {PRINCIPLE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'border-brand-magenta bg-elevated shadow-xs ring-2 ring-brand-magenta/15'
                      : 'border-border-subtle bg-elevated hover:border-border-strong hover:bg-surface'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-brand-magenta">
                      {tab.number}
                    </span>
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${
                        isActive
                          ? 'border-brand-magenta/30 bg-[#EEECFF] text-brand-magenta'
                          : 'border-border-subtle bg-canvas text-muted'
                      }`}
                    >
                      <Icon size={14} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-3">
                    <strong className="block font-display text-sm font-bold text-ink">
                      {tab.title}
                    </strong>
                    <span className="mt-0.5 line-clamp-1 block text-xs text-muted">
                      {tab.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. TAB: ALL PRINCIPLES (OVERVIEW) */}
      {activeTab === 'all' && (
        <section className="border-b border-border-subtle bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
            <div>
              <div className="flex items-center gap-2">
                <Badge tone="dark">Executive Summary</Badge>
                <span className="font-mono text-xs text-muted">3 Interlocking Pillars</span>
              </div>
              <h2 className="mt-2 font-poppins text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink">
                The Three Core Pillars of Visual Interface Systems
              </h2>
              <p className="mt-2.5 font-sans text-sm sm:text-[15px] leading-[1.68] text-muted-surface max-w-2xl">
                Color sets emotional tone and action focus; typography establishes reading order; and the spatial grid weaves balance across every screen.
              </p>
            </div>

            {/* Embed 3 Core Principles Switchboard */}
            <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
              <CraftSlide07CorePrinciples
                lang="en"
                onNavigateSlide={(slideIdx) => {
                  if (slideIdx === 7) setActiveTab('color');
                  else if (slideIdx === 9) setActiveTab('typography');
                  else if (slideIdx === 11) setActiveTab('grid');
                }}
              />
            </div>

            {/* Quick Summary Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#EEECFF] font-mono text-xs font-bold text-brand-magenta">
                      01
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">Color Theory</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                    Apply the <strong>60-30-10</strong> distribution rule. Reserve high-contrast accent colors strictly for primary CTA buttons so users never hesitate.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('color')}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-brand-magenta hover:underline cursor-pointer"
                >
                  <span>Learn Color Theory</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#EEECFF] font-mono text-xs font-bold text-brand-magenta">
                      02
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">Typography</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                    Build modular scales with <strong>decisive contrast jumps</strong> (e.g. 32px Headline vs 16px Body). Never exceed two font families in a single interface.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('typography')}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-brand-magenta hover:underline cursor-pointer"
                >
                  <span>Learn Typography</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#EEECFF] font-mono text-xs font-bold text-brand-magenta">
                      03
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">Grid &amp; Composition</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                    Lock all margins, paddings, and component spacing into an <strong>8pt spatial system</strong>. Provide ample breathing room so layouts never feel cramped.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('grid')}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-brand-magenta hover:underline cursor-pointer"
                >
                  <span>Learn Grid &amp; Layout</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. TAB: COLOR THEORY */}
      {(activeTab === 'all' || activeTab === 'color') && (
        <section className="border-b border-border-subtle bg-canvas">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
            <div className="border-b border-border-subtle pb-6">
              <div className="flex items-center gap-2">
                <Badge tone="orange">Principle 01 · Color Theory</Badge>
                <span className="font-mono text-xs text-muted">Harmony, Distribution &amp; Contrast</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Color Theory: Hue, Harmony &amp; The 60-30-10 Rule
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base max-w-3xl">
                In digital interfaces, color performs functional duties: reducing cognitive load, spotlighting interactive targets (CTA buttons), and signaling semantic system states (success, warning, error, neutral).
              </p>
            </div>

            {/* Specimen A: Interactive 12-Segment Color Wheel */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Interactive Specimen A</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    12-Segment Color Wheel &amp; Harmony Modes
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Rotate the wheel or click hue segments to explore complementary pairs, analogous ranges, and triadic schemes.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide14ColorWheelDemo lang="en" />
              </div>
            </div>

            {/* Specimen B: Aturan Distribusi 60-30-10 */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Interactive Specimen B</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    The 60-30-10 Distribution Rule in UI
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Observe how balanced color percentages are applied directly onto real interface components.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide09ColorDistributionDemo lang="en" />
              </div>
            </div>

            {/* Specimen C: Evaluasi Kontras WCAG 4.5:1 */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Interactive Specimen C</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Text &amp; CTA Button Contrast Ratio Testing (WCAG 4.5:1)
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Toggle switches to experience the readability gap when color contrast is calibrated to accessibility standards.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide16ContrastSwitchboard lang="en" />
              </div>
            </div>

            {/* Key Takeaways + Studio Connection */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 space-y-5">
              <h4 className="font-display text-base font-bold text-ink sm:text-lg">
                Designer Rules of Thumb: UI Color Theory
              </h4>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm text-ink/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Never use a 50:50 ratio</strong> between two bright, saturated colors—it creates visual vibration and eye fatigue.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Cap interactive accent colors to under 10%</strong> of total screen area so primary CTAs immediately command attention.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Dedicate 60% of canvas area to calm neutrals</strong> (off-white, subtle gray, dark slate) as a restful background foundation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Always validate at least 4.5:1 contrast</strong> (WCAG AA) so messages remain legible under low brightness or outdoor sunlight.</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                <span className="font-mono text-[11px] font-bold text-brand-magenta">
                  CONNECTED ACROSS STUDIO
                </span>
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/learn/chapter-04"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-3.5 py-1.5 font-display text-xs font-semibold text-ink no-underline hover:border-brand-magenta"
                  >
                    <BookOpen size={12} /> Lesson: M04 Type &amp; Color
                  </Link>
                  <Link
                    to="/playground?tool=color"
                    className="inline-flex items-center gap-1.5 rounded-full bg-dark px-3.5 py-1.5 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta"
                  >
                    <Sliders size={12} /> Test in Color Playground
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. TAB: TYPOGRAPHY */}
      {(activeTab === 'all' || activeTab === 'typography') && (
        <section className="border-b border-border-subtle bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
            <div className="border-b border-border-subtle pb-6">
              <div className="flex items-center gap-2">
                <Badge tone="dark">Principle 02 · Interface Typography</Badge>
                <span className="font-mono text-xs text-muted">Hierarchy, Readability &amp; Modular Scale</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Typography: The Art of Letterforms &amp; Message Hierarchy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base max-w-3xl">
                Over 90% of information in web and app interfaces is conveyed through written words. Exceptional typography guides the reader&apos;s eye naturally from primary headlines down to supporting details without friction.
              </p>
            </div>

            {/* Specimen A: Typography Definition & Specimen */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Interactive Specimen A</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Interface Typography Anatomy &amp; Hierarchy
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Visual comparison of structured typography using modular scale versus flat, unstructured text.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlideTypographyDefinitionDemo lang="en" />
              </div>
            </div>

            {/* Specimen B: Typography Switchboard */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Interactive Specimen B</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Typography Hierarchy Switches: Scale Jump, Weight &amp; Line Spacing
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Toggle individual levers to observe how proportional sizing and line-height transform reading speed.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide13TypographySwitchboard lang="en" />
              </div>
            </div>

            {/* Key Takeaways + Studio Connection */}
            <div className="rounded-2xl border border-border-subtle bg-canvas p-6 sm:p-8 space-y-5">
              <h4 className="font-display text-base font-bold text-ink sm:text-lg">
                Designer Rules of Thumb: UI Typography
              </h4>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm text-ink/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Establish decisive scale jumps:</strong> Avoid timid differences like an 18px title above 16px body copy. Use clear jumps like 28px/32px down to 15px/16px.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Scale line-height proportionally:</strong> Large display headlines need tighter line-height (110%–120%), whereas body copy requires room to breathe (140%–160%).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Constrain measure (line length):</strong> Keep body copy between 45 and 75 characters per line so the reader&apos;s eye effortlessly finds the next line.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Limit to maximum 2 font families:</strong> Pair one expressive display/serif for key headlines with a clean geometric sans-serif for UI elements.</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                <span className="font-mono text-[11px] font-bold text-brand-magenta">
                  CONNECTED ACROSS STUDIO
                </span>
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/learn/chapter-04"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-3.5 py-1.5 font-display text-xs font-semibold text-ink no-underline hover:border-brand-magenta"
                  >
                    <BookOpen size={12} /> Lesson: M04 Type &amp; Color
                  </Link>
                  <Link
                    to="/playground?tool=typography"
                    className="inline-flex items-center gap-1.5 rounded-full bg-dark px-3.5 py-1.5 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta"
                  >
                    <Sliders size={12} /> Test in Type Playground
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. TAB: GRID & COMPOSITION */}
      {(activeTab === 'all' || activeTab === 'grid') && (
        <section className="border-b border-border-subtle bg-canvas">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
            <div className="border-b border-border-subtle pb-6">
              <div className="flex items-center gap-2">
                <Badge tone="cobalt">Principle 03 · Spatial Grid &amp; Layout</Badge>
                <span className="font-mono text-xs text-muted">8pt Spatial System, Margins &amp; Padding</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Grid &amp; Composition: Structural Layout &amp; Spatial Anatomy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base max-w-3xl">
                A grid is not a cage that stifles creative ideas; it is the bedrock of visual order that ensures cross-screen consistency and enables clean developer implementation.
              </p>
            </div>

            {/* Specimen A: Margin, Padding, and Gutter Anatomy */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Interactive Specimen A</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Interface Spatial Anatomy: Margin, Padding &amp; Gutter
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Understand interface spatial boundaries so elements never collide or cling awkwardly to container edges.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide09AnatomyDemo lang="en" />
              </div>
            </div>

            {/* Specimen B: 12-Column Responsive Grid */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Interactive Specimen B</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    12-Column Responsive Grid &amp; Consistent Alignment
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Explore vertical column guides that orchestrate visual rhythm from header down to footer.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide08GridDemo lang="en" />
              </div>
            </div>

            {/* Key Takeaways + Studio Connection */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 space-y-5">
              <h4 className="font-display text-base font-bold text-ink sm:text-lg">
                Designer Rules of Thumb: Grid &amp; Composition
              </h4>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm text-ink/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Snap spacing to multiples of 8px:</strong> Use 8, 16, 24, 32, 48, 64px for padding and margins to create mathematically harmonious rhythm.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Embrace intentional white space:</strong> Empty space is not wasted space; it is visual breathing room that lets users process information.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Leverage a 12-column grid for desktop:</strong> Effortlessly accommodates symmetrical (6-6), asymmetrical (8-4), and three-column (4-4-4) layouts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Maintain consistent edge alignment:</strong> Anchor components along one dominant edge (typically strong left align) to create a natural visual path.</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                <span className="font-mono text-[11px] font-bold text-brand-magenta">
                  CONNECTED ACROSS STUDIO
                </span>
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/learn/chapter-05"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-3.5 py-1.5 font-display text-xs font-semibold text-ink no-underline hover:border-brand-magenta"
                  >
                    <BookOpen size={12} /> Lesson: M05 Layout &amp; Grid
                  </Link>
                  <Link
                    to="/playground?tool=grid"
                    className="inline-flex items-center gap-1.5 rounded-full bg-dark px-3.5 py-1.5 font-display text-xs font-semibold text-white no-underline hover:bg-brand-magenta"
                  >
                    <Sliders size={12} /> Test in Grid Playground
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. NEXT STEPS & ACTION STRIP */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-subtle bg-elevated p-8 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold text-brand-magenta">CONTINUE ACROSS STUDIO</span>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                Ready to Construct With These Principles?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Test rules interactively in Playground, follow the structured Learning Path, or build real deliverables in Workshop.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/workshop" variant="cobalt">
                <Layers size={16} aria-hidden="true" />
                <span>Enter Workshop</span>
              </Button>
              <Link
                to="/playground"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-2.5 font-display text-sm font-semibold text-ink no-underline transition-colors hover:border-brand-magenta hover:text-brand-magenta"
              >
                <Sliders size={16} aria-hidden="true" />
                <span>Open Playground</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
