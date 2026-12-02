import type { ProjectVisualKind } from '../types/project.types'

interface ProjectVisualPreviewProps {
  kind: ProjectVisualKind
  titleLabel?: string
  compact?: boolean
}

export default function ProjectVisualPreview({
  kind,
  titleLabel,
  compact = false,
}: ProjectVisualPreviewProps) {
  const heightClass = compact ? 'h-44 sm:h-48' : 'h-64 sm:h-72'

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e18] ${heightClass}`}
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:16px_16px]"
      />

      {/* Window chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="truncate font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          {titleLabel ?? kind}
        </span>
      </div>

      {/* Custom schematic UI preview per project */}
      <div className="relative z-10 flex h-[calc(100%-37px)] flex-col justify-center p-4 sm:p-5">
        {kind === 'kcg-grs' && <KcgGrsSchematic />}
        {kind === 'busbro' && <BusbroSchematic />}
        {kind === 'gpamate' && <GpamateSchematic />}
        {kind === 'tymer' && <TymerSchematic />}
        {kind === 'policybot' && <PolicybotSchematic />}
        {kind === 'icd10' && <Icd10Schematic />}
        {kind === 'blind' && <BlindSchematic />}
      </div>
    </div>
  )
}

function KcgGrsSchematic() {
  const stages = ['Submitted', 'Operator', 'Domain', 'Committee', 'Resolved']
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-5 gap-1.5">
        {stages.map((stage, i) => (
          <div
            key={stage}
            className={`rounded-lg border px-2 py-2 text-center ${
              i === 3
                ? 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200'
                : 'border-white/10 bg-white/[0.03] text-white/60'
            }`}
          >
            <div className="font-mono text-[9px] uppercase tracking-wider opacity-70">0{i + 1}</div>
            <div className="mt-0.5 truncate text-[10px] font-medium">{stage}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
          <div className="h-1.5 w-10 rounded bg-indigo-400/70" />
          <div className="mt-2 h-2 w-4/5 rounded bg-white/15" />
          <div className="mt-1.5 h-1.5 w-3/5 rounded bg-white/10" />
        </div>
        <div className="rounded-xl border border-indigo-400/30 bg-indigo-500/10 p-2.5">
          <div className="flex items-center justify-between">
            <div className="h-1.5 w-12 rounded bg-indigo-300" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <div className="mt-2 h-2 w-full rounded bg-white/20" />
          <div className="mt-1.5 h-1.5 w-2/3 rounded bg-white/10" />
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
          <div className="h-1.5 w-10 rounded bg-violet-400/70" />
          <div className="mt-2 h-2 w-3/4 rounded bg-white/15" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/10" />
        </div>
      </div>
    </div>
  )
}

function BusbroSchematic() {
  return (
    <div className="grid h-full grid-cols-[1.2fr_0.8fr] gap-3">
      <div className="relative overflow-hidden rounded-xl border border-sky-400/25 bg-sky-500/[0.06] p-3">
        <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
          <path
            d="M15 88 C 55 85, 68 25, 118 42 C 155 55, 172 22, 205 26"
            fill="none"
            stroke="rgb(56 189 248 / 0.55)"
            strokeWidth="2.5"
            strokeDasharray="5 4"
          />
          <circle cx="15" cy="88" r="4.5" fill="rgb(56 189 248)" />
          <circle cx="118" cy="42" r="6" fill="rgb(16 185 129)" />
          <circle cx="118" cy="42" r="12" fill="rgb(16 185 129 / 0.2)" />
          <circle cx="205" cy="26" r="4.5" fill="rgb(129 140 248)" />
        </svg>
        <span className="absolute bottom-2 left-2.5 rounded-md border border-sky-400/30 bg-[#0b0b12]/90 px-2 py-0.5 font-mono text-[9px] text-sky-300">
          WS · Live Telemetry
        </span>
      </div>
      <div className="flex flex-col justify-between gap-2">
        {['Student App · Flutter', 'Driver App · Flutter', 'Admin Panel · React'].map((item) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2"
          >
            <span className="truncate text-[10px] font-medium text-white/80">{item}</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
          </div>
        ))}
      </div>
    </div>
  )
}

function GpamateSchematic() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-xl border border-dashed border-fuchsia-400/40 bg-fuchsia-500/[0.07] p-3">
        <div className="font-mono text-[9px] uppercase tracking-wider text-fuchsia-300">
          PaddleOCR · Batch
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="h-2 w-4/5 rounded bg-white/20" />
          <div className="h-2 w-3/5 rounded bg-white/15" />
          <div className="h-2 w-2/3 rounded bg-fuchsia-300/35" />
        </div>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-wider text-white/50">
            CGPA Report
          </span>
          <span className="font-mono text-xs font-bold text-fuchsia-300">8.70</span>
        </div>
        <div className="mt-3 flex items-end gap-1.5">
          {[55, 68, 72, 84, 92].map((h, idx) => (
            <div
              key={idx}
              style={{ height: `${Math.round(h * 0.42)}px` }}
              className="flex-1 rounded-t bg-linear-to-t from-fuchsia-500/40 to-violet-400/80"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function TymerSchematic() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2.5">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-wider text-emerald-300">
            Active Execution
          </p>
          <p className="mt-0.5 text-xs font-medium text-white">API Schema Review</p>
        </div>
        <span className="font-mono text-base font-bold tracking-tight text-emerald-300">
          00:24:18
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Available', color: 'border-white/10 text-white/60' },
          { label: 'Completed', color: 'border-emerald-400/25 text-emerald-300' },
          { label: 'Cooldown +', color: 'border-teal-400/25 text-teal-300' },
        ].map((chip) => (
          <div
            key={chip.label}
            className={`rounded-lg border bg-white/[0.03] px-2.5 py-2 text-center font-mono text-[10px] ${chip.color}`}
          >
            {chip.label}
          </div>
        ))}
      </div>
    </div>
  )
}

function PolicybotSchematic() {
  return (
    <div className="grid h-full grid-cols-[0.75fr_1.25fr] gap-2.5">
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-2.5">
        <div className="font-mono text-[9px] uppercase tracking-wider text-amber-300/80">
          Notebooks
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="rounded bg-amber-500/15 px-2 py-1 text-[10px] text-amber-200">
            AI Governance
          </div>
          <div className="rounded bg-white/[0.03] px-2 py-1 text-[10px] text-white/55">
            Union Budget
          </div>
          <div className="rounded bg-white/[0.03] px-2 py-1 text-[10px] text-white/55">
            NEP 2020
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
        <div className="ml-auto max-w-[85%] rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[10px] text-white/80">
          Explain key governance rules?
        </div>
        <div className="mt-2 rounded-lg border border-amber-400/25 bg-amber-500/[0.08] p-2">
          <div className="h-1.5 w-11/12 rounded bg-white/25" />
          <div className="mt-1.5 h-1.5 w-3/4 rounded bg-white/15" />
          <div className="mt-2 inline-block rounded border border-amber-400/35 px-1.5 py-0.5 font-mono text-[8px] text-amber-300">
            [Citation · Sec 4.2]
          </div>
        </div>
      </div>
    </div>
  )
}

function Icd10Schematic() {
  const layers = ['1024', '512', '512', '256', 'ICD-10']
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-1.5">
        {layers.map((dim, idx) => (
          <div key={`${dim}-${idx}`} className="flex flex-1 items-center gap-1">
            <div className="w-full rounded-lg border border-violet-400/35 bg-violet-500/15 py-2 text-center font-mono text-[10px] font-semibold text-violet-200">
              {dim}
            </div>
            {idx < layers.length - 1 && (
              <span className="text-[10px] text-white/35" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-wider text-violet-300">
            Asymmetric Loss · 10-Seed Ensemble
          </p>
          <p className="mt-0.5 text-[11px] text-white/70">PALS TurboTech Build Hackathon 2025</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[9px] text-white/45">RANK 1 · MICRO-F2</p>
          <p className="font-mono text-sm font-bold text-violet-300">0.533</p>
        </div>
      </div>
    </div>
  )
}

function BlindSchematic() {
  return (
    <div className="grid grid-cols-[1.15fr_0.85fr] gap-3">
      <div className="relative flex items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/[0.06] p-3">
        <div className="relative h-20 w-full rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <div className="h-full w-full rounded border border-dashed border-cyan-400/50 bg-cyan-400/10 backdrop-blur-sm" />
          <span className="absolute right-3 top-3 rounded bg-cyan-500/20 px-1.5 py-0.5 font-mono text-[8px] text-cyan-200">
            OPEN-CV BLUR
          </span>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-1.5">
        {['Flutter Camera', 'Local FastAPI', 'NudeNet Edge'].map((node) => (
          <div
            key={node}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px] text-white/75"
          >
            {node}
          </div>
        ))}
      </div>
    </div>
  )
}
