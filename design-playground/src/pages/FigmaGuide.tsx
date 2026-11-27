import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, FlaskConical, Layers } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FigmaWorkspaceTour } from '../components/interactive/FigmaWorkspaceTour';
import {
  FigmaAutoLayoutAnnotatedInteractive,
  FigmaPropertiesAnnotatedInteractive,
  FigmaWorkspaceAnnotatedInteractive,
} from '../components/interactive/FigmaAnnotatedDiagrams';
import { FigmaBasicToolsReelsDemo } from '../components/interactive/FigmaBasicToolsReels';
import { MiniFigmaExercise } from '../components/interactive/MiniFigmaExercise';
import {
  CraftSlide24EssentialToolsDemo,
  CraftSlide26AutoLayoutDemo,
  CraftSlide27BuildingInterfaceDemo,
} from '../components/mentor/CraftSlideDemos';
import { WorkshopDesignSystemLab } from '../components/workshop/WorkshopDesignSystemLab';
import { WorkshopProjectStudio } from '../components/workshop/WorkshopProjectStudio';
import { HighlightText } from '../components/ui/HighlightText';
import { WorkshopTipsPopup } from '../components/tips/WorkshopTipsPopup';
import { useLearningStore } from '../stores/learningStore';

interface WorkshopStationMeta {
  id: string;
  num: string;
  shortTitle: string;
  focusTag: string;
}

const WORKSHOP_STATIONS: WorkshopStationMeta[] = [
  {
    id: 'ws-fundamentals',
    num: '01',
    shortTitle: 'Fundamentals',
    focusTag: 'Tools & UI3',
  },
  {
    id: 'ws-frames',
    num: '02',
    shortTitle: 'Frames & Props',
    focusTag: 'Constraints',
  },
  {
    id: 'ws-autolayout',
    num: '03',
    shortTitle: 'Auto Layout',
    focusTag: 'Flex & Spacing',
  },
  {
    id: 'ws-systems',
    num: '04',
    shortTitle: 'Components & DS',
    focusTag: 'Variants & Tokens',
  },
  {
    id: 'ws-construct',
    num: '05',
    shortTitle: 'Construction',
    focusTag: 'Live Hero Lab',
  },
  {
    id: 'ws-projects',
    num: '06',
    shortTitle: 'Guided Projects',
    focusTag: 'Brief & Starter Pack',
  },
];

function WorkshopStationHeader({
  num,
  headingId,
  category,
  title,
  description,
  focusTag,
  pillSurface = 'bg-elevated',
}: {
  num: string;
  headingId: string;
  category: string;
  title: string;
  description: string;
  focusTag: string;
  pillSurface?: string;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border-strong/70 pb-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex items-start gap-4">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-dark font-mono text-lg font-extrabold text-white tabular-nums"
        >
          {num}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[#D0C8FF] bg-[#EEECFF] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4929D6] tabular-nums">
              STATION {num} OF 06
            </span>
            <span className="font-mono text-xs font-bold text-brand-magenta">
              {category}
            </span>
          </div>
          <h2
            id={headingId}
            className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-surface">
            <HighlightText text={description} variant="soft" />
          </p>
        </div>
      </div>

      <span
        className={`hidden shrink-0 items-center gap-1.5 self-start rounded-full border border-border-strong px-3 py-1 font-mono text-[11px] font-semibold text-muted-surface lg:inline-flex lg:self-end ${pillSurface}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" aria-hidden="true" />
        <span>
          Station {num} · {focusTag}
        </span>
      </span>
    </div>
  );
}

export function FigmaGuide() {
  const setCurrentSession = useLearningStore((s) => s.setCurrentSession);
  const [activeStationId, setActiveStationId] = useState<string>(
    WORKSHOP_STATIONS[0].id
  );
  const wayfinderListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCurrentSession('session-m06');
  }, [setCurrentSession]);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const offsetThreshold = 200;
      let currentId = WORKSHOP_STATIONS[0].id;
      for (const sec of WORKSHOP_STATIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offsetThreshold) {
          currentId = sec.id;
        }
      }
      setActiveStationId(currentId);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, []);

  const activeIdx = Math.max(
    0,
    WORKSHOP_STATIONS.findIndex((s) => s.id === activeStationId)
  );
  const activeStation = WORKSHOP_STATIONS[activeIdx] ?? WORKSHOP_STATIONS[0];

  useEffect(() => {
    const container = wayfinderListRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLElement>('[aria-current="location"]');
    if (!activeBtn) return;
    const targetLeft =
      activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeStationId]);

  const scrollToStation = (id: string) => {
    setActiveStationId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageContainer>
      {/* 1. 04 — WORKSHOP HERO HEADER */}
      <section id="workshop-overview" className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-1 text-xs font-semibold text-ink shadow-2xs">
                <Layers size={13} className="text-brand-magenta" aria-hidden="true" />
                <span className="font-mono">04 — WORKSHOP</span>
                <span className="text-border-strong" aria-hidden="true">·</span>
                <span className="text-muted">Apply · Construct · Produce</span>
              </div>

              <h1 className="mt-4 font-poppins text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.09] tracking-[-0.032em] text-ink">
                An active workspace to construct real interfaces.
              </h1>

              <p className="mt-3.5 font-sans text-sm sm:text-[15px] leading-[1.68] text-muted-surface max-w-xl">
                Move beyond passive tutorials. Master Figma Fundamentals, Frames &amp; Constraints, Auto Layout, Components &amp; Design Systems, and produce finished interfaces in Guided Projects.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => scrollToStation('ws-projects')}
                  className="inline-flex items-center gap-2 rounded-full bg-dark px-5 py-2.5 font-display text-xs font-semibold text-white hover:bg-brand-magenta transition-colors cursor-pointer"
                >
                  <span>Jump to Guided Projects</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToStation('ws-construct')}
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-elevated px-5 py-2.5 font-display text-xs font-semibold text-ink hover:border-dark transition-colors cursor-pointer"
                >
                  <span>Open Live Hero Builder</span>
                </button>
              </div>
            </div>

            {/* 7 Core Workshop Curriculum Pillars Index */}
            <div className="w-full lg:max-w-md rounded-3xl border border-border-subtle bg-elevated p-5 space-y-3">
              <span className="font-mono text-[10px] font-bold text-brand-magenta block">
                WORKSHOP SCOPE (7 CORE CAPABILITIES)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Figma Fundamentals',
                  'Frames & Constraints',
                  'Auto Layout',
                  'Components & Variants',
                  'Design Systems',
                  'Interface Construction',
                  'Guided Projects',
                ].map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1 font-display text-[11px] font-semibold text-ink"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10">
            <FigmaBasicToolsReelsDemo
              badgeText="Workshop Flow · Blank Canvas to Production"
              headingText="Watch How a Blank Frame Becomes a Structured Interface"
            />
          </div>
        </div>
      </section>

      {/* Sticky Workspace Wayfinder */}
      <nav
        aria-label="Workshop workspace stations"
        className="sticky top-0 z-30 border-b border-border-subtle bg-elevated/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center justify-between gap-2 lg:shrink-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-brand-magenta" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold text-muted">
                WORKSPACE
              </span>
              <span className="rounded-md bg-dark px-2 py-0.5 font-mono text-[11px] font-bold text-white tabular-nums">
                {activeStation.num} / 0{WORKSHOP_STATIONS.length} · {activeStation.shortTitle}
              </span>
            </div>
          </div>

          <div
            ref={wayfinderListRef}
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0"
          >
            {WORKSHOP_STATIONS.map((sec) => {
              const isCurrent = sec.id === activeStationId;
              return (
                <button
                  key={sec.id}
                  type="button"
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={() => scrollToStation(sec.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-display text-xs font-semibold transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-brand-magenta bg-brand-magenta text-white'
                      : 'border-border-subtle bg-canvas text-ink hover:border-brand-magenta hover:text-brand-magenta'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-bold tabular-nums ${
                      isCurrent ? 'text-white' : 'text-brand-magenta'
                    }`}
                  >
                    {sec.num}
                  </span>
                  <span>{sec.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-[3px] w-full bg-surface" aria-hidden="true">
          <div
            className="h-full bg-brand-magenta transition-colors"
            style={{
              width: `${Math.round(((activeIdx + 1) / WORKSHOP_STATIONS.length) * 100)}%`,
            }}
          />
        </div>
      </nav>

      {/* STATION 01 — Figma Fundamentals */}
      <section
        id="ws-fundamentals"
        aria-labelledby="heading-ws-01"
        className="scroll-mt-32 border-b border-border-subtle bg-canvas py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl space-y-7 px-4 sm:px-6 lg:px-8">
          <WorkshopStationHeader
            num="01"
            headingId="heading-ws-01"
            category="FIGMA FUNDAMENTALS"
            title="CORE TOOLS & WORKSPACE ORIENTATION."
            description="Start by mastering the **6 essential creation tools** and navigating Figma’s **Toolbar, Layers Tree, and Inspector** cleanly."
            focusTag={WORKSHOP_STATIONS[0].focusTag}
          />

          <CraftSlide24EssentialToolsDemo />
          <FigmaWorkspaceTour mode="shortcuts-only" />
          <FigmaWorkspaceAnnotatedInteractive />
        </div>
      </section>

      {/* STATION 02 — Frames & Constraints */}
      <section
        id="ws-frames"
        aria-labelledby="heading-ws-02"
        className="scroll-mt-32 border-b border-border-subtle bg-surface py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl space-y-7 px-4 sm:px-6 lg:px-8">
          <WorkshopStationHeader
            num="02"
            headingId="heading-ws-02"
            category="FRAMES & CONSTRAINTS"
            title="CONTROL DIMENSIONS, PROPERTIES & RESPONSIVE EDGES."
            description="Use **Frames (F)** instead of flat groups so layout grids, **Constraints**, Fill, Stroke, and typography stay predictable when resizing."
            focusTag={WORKSHOP_STATIONS[1].focusTag}
          />

          <FigmaPropertiesAnnotatedInteractive />
        </div>
      </section>

      {/* STATION 03 — Auto Layout */}
      <section
        id="ws-autolayout"
        aria-labelledby="heading-ws-03"
        className="scroll-mt-32 border-b border-border-subtle bg-canvas py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl space-y-7 px-4 sm:px-6 lg:px-8">
          <WorkshopStationHeader
            num="03"
            headingId="heading-ws-03"
            category="AUTO LAYOUT (SHIFT + A)"
            title="ENGINEER ADAPTIVE SPACING & FLEX STACKS."
            description="**Auto Layout** locks internal padding and gaps so buttons, badges, and cards expand cleanly whenever copy changes."
            focusTag={WORKSHOP_STATIONS[2].focusTag}
          />

          <FigmaAutoLayoutAnnotatedInteractive />
          <CraftSlide26AutoLayoutDemo />
        </div>
      </section>

      {/* STATION 04 — Components, Variants & Design Systems */}
      <section
        id="ws-systems"
        aria-labelledby="heading-ws-04"
        className="scroll-mt-32 border-b border-border-subtle bg-surface py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl space-y-7 px-4 sm:px-6 lg:px-8">
          <WorkshopStationHeader
            num="04"
            headingId="heading-ws-04"
            category="COMPONENTS, VARIANTS & DESIGN SYSTEMS"
            title="BUILD ONCE, SYNC EVERYWHERE."
            description="Turn repeated buttons and cards into **Master Components** with **Variants** and bind them to shared **Color & Spacing Tokens**."
            focusTag={WORKSHOP_STATIONS[3].focusTag}
          />

          <WorkshopDesignSystemLab />
        </div>
      </section>

      {/* STATION 05 — Interface Construction */}
      <section
        id="ws-construct"
        aria-labelledby="heading-ws-05"
        className="scroll-mt-32 border-b border-border-subtle bg-canvas py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl space-y-7 px-4 sm:px-6 lg:px-8">
          <WorkshopStationHeader
            num="05"
            headingId="heading-ws-05"
            category="INTERFACE CONSTRUCTION"
            title="CONSTRUCT A COMPLETE HERO SECTION."
            description="Follow the **6-stage interface assembly flow**, then construct and test your own live hero frame in the interactive sandbox below."
            focusTag={WORKSHOP_STATIONS[4].focusTag}
          />

          <CraftSlide27BuildingInterfaceDemo hideSandboxTab />

          <div>
            <h3 className="mb-3 font-display text-lg font-bold text-ink">
              Interactive Construction Sandbox: Build &amp; Tune Your Hero
            </h3>
            <MiniFigmaExercise
              initialHeadline="WE TURN BOLD IDEAS INTO DIGITAL EXPERIENCES."
              initialSubheading="A creative studio exploring design, technology, and meaningful digital interactions."
              initialButtonLabel="EXPLORE OUR WORK"
            />
          </div>
        </div>
      </section>

      {/* STATION 06 — Guided Projects */}
      <section
        id="ws-projects"
        aria-labelledby="heading-ws-06"
        className="scroll-mt-32 border-b border-border-subtle bg-surface py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl space-y-7 px-4 sm:px-6 lg:px-8">
          <WorkshopStationHeader
            num="06"
            headingId="heading-ws-06"
            category="GUIDED PROJECTS"
            title="PRODUCE FINISHED WORK FROM A BRIEF."
            description="Pick a project brief below, download the **starter wireframe SVG & copy sheet**, work through the 4 stages in Figma, and verify every checkpoint."
            focusTag={WORKSHOP_STATIONS[5].focusTag}
          />

          <WorkshopProjectStudio />
        </div>
      </section>

      {/* Bottom Workspace Bridge */}
      <section className="bg-canvas py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-dark bg-dark p-7 text-white sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs font-bold text-[#A896FF]">
                CONTINUE YOUR WORKFLOW
              </span>
              <h2 className="mt-1 font-poppins text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
                Need fresh visual inspiration or quick spacing tests?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full border border-[#2A2928] bg-[#20201F] px-5 py-2.5 font-display text-xs font-semibold text-white no-underline transition-colors hover:border-[#684AFF]"
              >
                <Compass size={14} aria-hidden="true" />
                <span>Explore Breakdowns</span>
              </Link>
              <Link
                to="/lab"
                className="inline-flex items-center gap-2 rounded-full bg-brand-magenta px-5 py-2.5 font-display text-xs font-semibold text-white no-underline transition-colors hover:bg-brand-magenta-hover"
              >
                <FlaskConical size={14} aria-hidden="true" />
                <span>Open Playground</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WorkshopTipsPopup contextKey="figma-guide" />
    </PageContainer>
  );
}
