import type { ProjectAccent } from '../types/project.types'

export interface ProjectAccentStyle {
  text: string
  border: string
  hoverBorder: string
  bgSoft: string
  badge: string
  dot: string
  glow: string
  gradient: string
  ring: string
}

export const PROJECT_ACCENTS: Record<ProjectAccent, ProjectAccentStyle> = {
  indigo: {
    text: 'text-indigo-400',
    border: 'border-indigo-400/30',
    hoverBorder: 'hover:border-indigo-400/60',
    bgSoft: 'bg-indigo-500/10',
    badge: 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200',
    dot: 'bg-indigo-400',
    glow: 'bg-indigo-600/20',
    gradient: 'from-indigo-500/25 via-violet-500/10 to-transparent',
    ring: 'focus-visible:ring-indigo-400',
  },
  sky: {
    text: 'text-sky-400',
    border: 'border-sky-400/30',
    hoverBorder: 'hover:border-sky-400/60',
    bgSoft: 'bg-sky-500/10',
    badge: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
    dot: 'bg-sky-400',
    glow: 'bg-sky-600/20',
    gradient: 'from-sky-500/25 via-indigo-500/10 to-transparent',
    ring: 'focus-visible:ring-sky-400',
  },
  fuchsia: {
    text: 'text-fuchsia-400',
    border: 'border-fuchsia-400/30',
    hoverBorder: 'hover:border-fuchsia-400/60',
    bgSoft: 'bg-fuchsia-500/10',
    badge: 'border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200',
    dot: 'bg-fuchsia-400',
    glow: 'bg-fuchsia-600/20',
    gradient: 'from-fuchsia-500/25 via-violet-500/10 to-transparent',
    ring: 'focus-visible:ring-fuchsia-400',
  },
  emerald: {
    text: 'text-emerald-400',
    border: 'border-emerald-400/30',
    hoverBorder: 'hover:border-emerald-400/60',
    bgSoft: 'bg-emerald-500/10',
    badge: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
    dot: 'bg-emerald-400',
    glow: 'bg-emerald-600/20',
    gradient: 'from-emerald-500/25 via-teal-500/10 to-transparent',
    ring: 'focus-visible:ring-emerald-400',
  },
  amber: {
    text: 'text-amber-400',
    border: 'border-amber-400/30',
    hoverBorder: 'hover:border-amber-400/60',
    bgSoft: 'bg-amber-500/10',
    badge: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
    dot: 'bg-amber-400',
    glow: 'bg-amber-600/20',
    gradient: 'from-amber-500/25 via-orange-500/10 to-transparent',
    ring: 'focus-visible:ring-amber-400',
  },
  violet: {
    text: 'text-violet-400',
    border: 'border-violet-400/30',
    hoverBorder: 'hover:border-violet-400/60',
    bgSoft: 'bg-violet-500/10',
    badge: 'border-violet-400/30 bg-violet-500/10 text-violet-200',
    dot: 'bg-violet-400',
    glow: 'bg-violet-600/20',
    gradient: 'from-violet-500/25 via-indigo-500/10 to-transparent',
    ring: 'focus-visible:ring-violet-400',
  },
  cyan: {
    text: 'text-cyan-400',
    border: 'border-cyan-400/30',
    hoverBorder: 'hover:border-cyan-400/60',
    bgSoft: 'bg-cyan-500/10',
    badge: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200',
    dot: 'bg-cyan-400',
    glow: 'bg-cyan-600/20',
    gradient: 'from-cyan-500/25 via-sky-500/10 to-transparent',
    ring: 'focus-visible:ring-cyan-400',
  },
}
