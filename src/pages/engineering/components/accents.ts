import type { Accent } from '../data/engineering.data'

export interface AccentClasses {
  text: string
  border: string
  bg: string
  glow: string
  chip: string
  dot: string
  hoverBorder: string
  rail: string
}

// Full class names are written out so Tailwind can detect them.
export const ACCENTS: Record<Accent, AccentClasses> = {
  indigo: {
    text: 'text-indigo-400',
    border: 'border-indigo-400/30',
    bg: 'bg-indigo-500/5',
    glow: 'bg-indigo-500/20',
    chip: 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200',
    dot: 'bg-indigo-400',
    hoverBorder: 'hover:border-indigo-400/60',
    rail: 'bg-indigo-400',
  },
  sky: {
    text: 'text-sky-400',
    border: 'border-sky-400/30',
    bg: 'bg-sky-500/5',
    glow: 'bg-sky-500/20',
    chip: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
    dot: 'bg-sky-400',
    hoverBorder: 'hover:border-sky-400/60',
    rail: 'bg-sky-400',
  },
  emerald: {
    text: 'text-emerald-400',
    border: 'border-emerald-400/30',
    bg: 'bg-emerald-500/5',
    glow: 'bg-emerald-500/20',
    chip: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
    dot: 'bg-emerald-400',
    hoverBorder: 'hover:border-emerald-400/60',
    rail: 'bg-emerald-400',
  },
  fuchsia: {
    text: 'text-fuchsia-400',
    border: 'border-fuchsia-400/30',
    bg: 'bg-fuchsia-500/5',
    glow: 'bg-fuchsia-500/20',
    chip: 'border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200',
    dot: 'bg-fuchsia-400',
    hoverBorder: 'hover:border-fuchsia-400/60',
    rail: 'bg-fuchsia-400',
  },
  amber: {
    text: 'text-amber-400',
    border: 'border-amber-400/30',
    bg: 'bg-amber-500/5',
    glow: 'bg-amber-500/20',
    chip: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
    dot: 'bg-amber-400',
    hoverBorder: 'hover:border-amber-400/60',
    rail: 'bg-amber-400',
  },
  violet: {
    text: 'text-violet-400',
    border: 'border-violet-400/30',
    bg: 'bg-violet-500/5',
    glow: 'bg-violet-500/20',
    chip: 'border-violet-400/30 bg-violet-500/10 text-violet-200',
    dot: 'bg-violet-400',
    hoverBorder: 'hover:border-violet-400/60',
    rail: 'bg-violet-400',
  },
}