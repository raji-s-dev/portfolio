import type { ReactNode } from 'react'

interface PageHeroProps {
  id: string
  eyebrow: string
  title: string
  subtitle?: string
  paragraphs: string[]
  aside?: ReactNode
  children?: ReactNode
}

export default function PageHero({
  id,
  eyebrow,
  title,
  subtitle,
  paragraphs,
  aside,
  children,
}: PageHeroProps) {
  return (
    <section id={id} className="relative isolate overflow-hidden border-b border-white/10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 -top-24 h-80 w-80 rounded-full bg-indigo-600/25 blur-3xl" />
        <div className="absolute -right-20 top-1/2 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" />
      </div>

      <div
        className={`mx-auto grid max-w-6xl gap-12 px-6 py-20 md:py-28 ${
          aside ? 'lg:grid-cols-[1.4fr_1fr] lg:items-center' : ''
        }`}
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-400">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && <h2 className="mt-5 max-w-2xl text-lg text-white/70 sm:text-xl">{subtitle}</h2>}

          <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-white/60">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {children}
        </div>

        {aside}
      </div>
    </section>
  )
}