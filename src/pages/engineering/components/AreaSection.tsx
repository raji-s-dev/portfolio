import SmartLink from '../../../components/ui/SmartLink'
import ButtonLink from '../../../components/ui/ButtonLink'
import type { EngineeringArea } from '../data/engineering.data'
import { ACCENTS } from './accents'
import AreaVisual from './AreaVisual'

interface AreaSectionProps {
  area: EngineeringArea
}

export default function AreaSection({ area }: AreaSectionProps) {
  const a = ACCENTS[area.accent]
  const flip = Number(area.number) % 2 === 0

  return (
    <section
      id={area.id}
      className={`scroll-mt-20 border-b border-white/10 px-6 py-20 md:py-28 ${
        flip ? 'bg-white/[0.02]' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Top: text + visual */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className={flip ? 'lg:order-2' : ''}>
            <div className="flex items-end gap-4">
              <span className="select-none text-7xl font-black leading-none text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.2)]">
                {area.number}
              </span>
              <span className={`mb-2 font-mono text-xs uppercase tracking-[0.2em] ${a.text}`}>
                {area.title}
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {area.heading}
            </h2>

            <div className="mt-6 space-y-4 leading-relaxed text-white/60">
              {area.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {area.tech && (
              <div className="mt-8">
                <p className="text-xs uppercase tracking-widest text-white/40">{area.techLabel}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {area.tech.map((t) => (
                    <li key={t} className={`rounded-full border px-3 py-1 text-xs ${a.chip}`}>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className={`relative isolate ${flip ? 'lg:order-1' : ''}`}>
            <div
              aria-hidden
              className={`absolute inset-6 -z-10 rounded-full blur-3xl ${a.glow}`}
            />
            <div className={`aspect-[16/11] rounded-3xl border p-6 backdrop-blur ${a.border} ${a.bg} ${a.text}`}>
              <AreaVisual kind={area.kind} />
            </div>
          </div>
        </div>

        {/* Bottom: work list + projects */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6 md:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/60">
              {area.workLabel}
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-1">
              {area.work.map((w) => (
                <li key={w} className="flex gap-3 text-sm text-white/70">
                  <span aria-hidden className={`mt-0.5 ${a.text}`}>
                    ✓
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6 md:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/60">
              {area.projectsLabel}
            </h3>
            <ul className="mt-5 space-y-3">
              {area.projects.map((p) => (
                <li key={p.name}>
                  <SmartLink
                    href={p.href}
                    className={`group block rounded-xl border border-white/10 p-4 transition ${a.hoverBorder}`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-medium text-white">{p.name}</span>
                      <span
                        aria-hidden
                        className={`transition group-hover:translate-x-1 ${a.text}`}
                      >
                        ↗
                      </span>
                    </span>
                    <span className="mt-1 block text-sm text-white/55">{p.text}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ButtonLink href={area.cta.href}>{area.cta.label}</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}