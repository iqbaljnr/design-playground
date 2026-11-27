import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Download,
  FileText,
  Layers,
  Sparkles,
} from 'lucide-react';
import { GUIDED_WORKSHOP_PROJECTS } from '../../content/workshop/workshopTracks';
import { downloadSvgFile, downloadTextFile } from '../../utils/assetDownload';

const STORAGE_KEY = 'design-playground-workshop-checkpoints-v1';

export function WorkshopProjectStudio() {
  const [activeId, setActiveId] = useState<string>(GUIDED_WORKSHOP_PROJECTS[0].id);
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  const activeProject =
    GUIDED_WORKSHOP_PROJECTS.find((p) => p.id === activeId) ??
    GUIDED_WORKSHOP_PROJECTS[0];

  const toggleCheckpoint = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const completedInProject = activeProject.checkpoints.filter((c) =>
    checkedIds.includes(c.id)
  ).length;

  return (
    <div className="space-y-6">
      {/* Guided Project Selector Tabs */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {GUIDED_WORKSHOP_PROJECTS.map((proj) => {
          const isSelected = proj.id === activeProject.id;
          const doneCount = proj.checkpoints.filter((c) =>
            checkedIds.includes(c.id)
          ).length;

          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => setActiveId(proj.id)}
              className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-dark bg-dark text-white shadow-sm'
                  : 'border-border-subtle bg-elevated text-ink hover:border-brand-magenta'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[10px] font-bold ${
                    isSelected ? 'text-[#A896FF]' : 'text-brand-magenta'
                  }`}
                >
                  {proj.code.toUpperCase()}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                    isSelected
                      ? 'bg-white/15 text-white'
                      : 'bg-surface text-muted'
                  }`}
                >
                  {doneCount}/{proj.checkpoints.length} checked
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold tracking-tight">
                {proj.title}
              </h3>
              <p
                className={`mt-1 text-xs leading-relaxed ${
                  isSelected ? 'text-white/75' : 'text-muted-surface'
                }`}
              >
                {proj.canvasSize} · {proj.duration}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Project Workspace Card */}
      <div className="overflow-hidden rounded-3xl border border-border-subtle bg-elevated">
        {/* Top Project Brief Header */}
        <div className="border-b border-border-subtle bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-magenta px-3 py-0.5 font-mono text-[10px] font-bold text-white">
                  {activeProject.code}
                </span>
                <span className="rounded-full border border-border-strong bg-elevated px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                  {activeProject.canvasSize}
                </span>
                <span className="rounded-full border border-border-strong bg-elevated px-2.5 py-0.5 font-mono text-[10px] font-semibold text-muted">
                  {activeProject.difficulty} · {activeProject.duration}
                </span>
              </div>
              <h3 className="mt-3 font-poppins text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-ink">
                {activeProject.code} — {activeProject.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-[1.68] text-muted-surface max-w-2xl">
                {activeProject.projectBrief}
              </p>
            </div>

            {/* Reference Starter Pack Downloads */}
            <div className="w-full sm:w-auto shrink-0 rounded-2xl border border-border-subtle bg-elevated p-4 space-y-2.5">
              <span className="font-mono text-[10px] font-bold text-brand-magenta block">
                REFERENCE STARTER FILES
              </span>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadSvgFile(
                      activeProject.referenceFiles.svgMarkup,
                      activeProject.referenceFiles.svgName
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-dark px-3.5 py-2 font-display text-xs font-semibold text-white hover:bg-brand-magenta transition-colors cursor-pointer"
                >
                  <Download size={13} aria-hidden="true" />
                  <span>Wireframe (.SVG)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      activeProject.referenceFiles.txtContent,
                      activeProject.referenceFiles.txtName
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-strong bg-canvas px-3.5 py-2 font-display text-xs font-semibold text-ink hover:border-brand-magenta transition-colors cursor-pointer"
                >
                  <FileText size={13} aria-hidden="true" />
                  <span>Copy &amp; Specs (.TXT)</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Construction Stages + Checkpoints Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Step-by-Step Build Stages */}
          <div className="border-b border-border-subtle p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-ink">
                <Layers size={14} className="text-brand-magenta" aria-hidden="true" />
                Construction Workflow (4 Stages)
              </span>
              <span className="font-mono text-[11px] text-muted">
                Build directly inside Figma
              </span>
            </div>

            <div className="space-y-3">
              {activeProject.stages.map((st) => (
                <div
                  key={st.step}
                  className="rounded-2xl border border-border-subtle bg-surface p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-dark font-mono text-[11px] font-bold text-white">
                        {st.step}
                      </span>
                      <h4 className="font-display text-sm font-bold text-ink">
                        {st.title}
                      </h4>
                    </div>
                    <span className="rounded-md border border-border-strong bg-elevated px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-magenta">
                      {st.figmaAction}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-surface">
                    {st.instruction}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Checkpoints & Final Outcome */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 space-y-6">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-xs font-bold text-ink">
                  Quality Checkpoints
                </span>
                <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[11px] font-bold text-brand-magenta tabular-nums">
                  {completedInProject} / {activeProject.checkpoints.length} Done
                </span>
              </div>

              <div className="space-y-2.5">
                {activeProject.checkpoints.map((cp) => {
                  const isDone = checkedIds.includes(cp.id);
                  return (
                    <button
                      key={cp.id}
                      type="button"
                      onClick={() => toggleCheckpoint(cp.id)}
                      aria-pressed={isDone}
                      className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                        isDone
                          ? 'border-[#C6DEC8] bg-[#EDF5ED]'
                          : 'border-border-subtle bg-canvas hover:border-brand-magenta'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 size={17} className="text-[#1F4A24]" />
                        ) : (
                          <Circle size={17} className="text-muted" />
                        )}
                      </span>
                      <div>
                        <span
                          className={`block font-display text-xs font-bold ${
                            isDone ? 'text-[#1F4A24]' : 'text-ink'
                          }`}
                        >
                          {cp.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-surface">
                          {cp.verifyHint}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Final Outcome Box */}
            <div className="rounded-2xl border border-dark bg-dark p-5 text-white">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#A896FF]">
                <Sparkles size={12} aria-hidden="true" />
                <span>FINAL OUTCOME</span>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/90">
                {activeProject.finalOutcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
