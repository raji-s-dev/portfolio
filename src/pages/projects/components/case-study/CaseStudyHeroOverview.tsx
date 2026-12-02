import ButtonLink from '../../../../components/ui/ButtonLink'
import SmartLink from '../../../../components/ui/SmartLink'
import type { ProjectCaseStudyData } from '../../types/project.types'
import { PROJECT_ACCENTS } from '../projectAccents'
import { ArrowUpRightIcon, TrophyIcon } from '../ProjectIcons'

interface CaseStudyHeroOverviewProps {
  data: ProjectCaseStudyData
}

export default function CaseStudyHeroOverview({ data }: CaseStudyHeroOverviewProps) {
  const accent = PROJECT_ACCENTS[data.accent]
  const { overview, name, category, number, badges } = data

  return (
    <section
      id={overview.id}
      className="relative isolate scroll-mt-20 overflow-hidden border-b border-white/10 px-6 py-16 md:py-24"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className={`absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl ${accent.glow}`} />
        <div className="absolute -right-24 top-1/2 h-80 w-80 rounded-full bg-indigo-600/15 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-white/50">
          <SmartLink href="/projects" className="transition hover:text-white">
            Projects
          </SmartLink>
          <span aria-hidden="true">/</span>
          <span className="text-white/65">{category}</span>
          <span aria-hidden="true">/</span>
          <span className={accent.text}>{data.shortName}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`font-mono text-xs uppercase tracking-[0.22em] ${accent.text}`}>
                {overview.eyebrow} · {number}
              </span>
              {badges.map((badge) => (
                <span
                  key={badge}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium ${accent.badge}`}
                >
                  <TrophyIcon className="h-3 w-3" />
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {name}
            </h1>

            <p className="mt-4 max-w-2xl text-xl font-medium leading-snug text-white/80">
              {overview.headline}
            </p>

            <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-white/60">
              {overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {overview.actions.length > 0 && (
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {overview.actions.map((action) => (
                  <ButtonLink
                    key={action.label}
                    href={action.href}
                    variant={action.variant ?? 'ghost'}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {action.label}
                      {action.external && <ArrowUpRightIcon className="h-4 w-4" />}
                    </span>
                  </ButtonLink>
                ))}
              </div>
            )}

            {overview.metrics && overview.metrics.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {overview.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                      {metric.label}
                    </dt>
                    <dd className="mt-1 text-base font-semibold text-white">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Structured Project Details Card */}
          <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
                Project Details
              </h2>
              <span className={`h-2 w-2 rounded-full ${accent.dot}`} aria-hidden="true" />
            </div>

            <dl className="mt-5 space-y-4">
              {overview.facts.map((fact, idx) => (
                <div key={fact.label} className={idx > 0 ? 'border-t border-white/10 pt-4' : ''}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-400">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white/85">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
