import PageNav from '../../../../components/ui/PageNav'
import SectionHeading from '../../../../components/ui/SectionHeading'
import SmartLink from '../../../../components/ui/SmartLink'
import type { ProjectCaseStudyData } from '../../types/project.types'
import { PROJECT_ACCENTS } from '../projectAccents'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  GitHubMarkIcon,
  LockIcon,
  TrophyIcon,
} from '../ProjectIcons'

interface CaseStudySectionProps {
  data: ProjectCaseStudyData
}

export function CaseStudyResultsSection({ data }: CaseStudySectionProps) {
  const { results, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section id={results.id} className="scroll-mt-20 border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="11 · Results & Achievements"
          title={results.heading}
          description={results.description}
        />

        {results.highlight && (
          <div
            className={`mt-10 rounded-3xl border bg-linear-to-br p-6 sm:p-8 ${accent.border} ${accent.gradient}`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${accent.badge}`}>
                <TrophyIcon className="h-3.5 w-3.5" />
                {results.highlight.badge}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">
              {results.highlight.title}
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/75">
              {results.highlight.detail}
            </p>
          </div>
        )}

        <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
          {results.outcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-white/75"
            >
              <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>

        {results.comparison && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b12]">
            <div className="border-b border-white/10 px-6 py-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
                {results.comparison.title}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/45">
                    <th className="px-6 py-3 font-medium">{results.comparison.columns[0]}</th>
                    <th className="px-6 py-3 font-medium">{results.comparison.columns[1]}</th>
                    <th className="px-6 py-3 font-medium text-emerald-400">
                      {results.comparison.columns[2]}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {results.comparison.rows.map((row) => (
                    <tr key={row.label}>
                      <td className="px-6 py-3.5 font-medium text-white">{row.label}</td>
                      <td className="px-6 py-3.5 text-white/55">{row.baseline}</td>
                      <td className="px-6 py-3.5 font-medium text-emerald-300">{row.current}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export function CaseStudyRepositoriesSection({ data }: CaseStudySectionProps) {
  const { repositories, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section
      id={repositories.id}
      className="scroll-mt-20 border-b border-white/10 bg-white/[0.015] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="12 · GitHub Repositories"
          title={repositories.heading}
          description={repositories.description}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {repositories.items.map((repo) => (
            <div
              key={repo.name}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0b12] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-white">
                    {repo.visibility === 'Private' ? (
                      <LockIcon className="h-4 w-4 text-white/60" />
                    ) : (
                      <GitHubMarkIcon className="h-4 w-4 text-white/80" />
                    )}
                    <h3 className="text-base font-semibold">{repo.name}</h3>
                  </div>

                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                      repo.visibility === 'Public'
                        ? accent.badge
                        : 'border-white/15 bg-white/[0.04] text-white/60'
                    }`}
                  >
                    {repo.visibility}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-white/60">{repo.description}</p>
              </div>

              {repo.href && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <SmartLink
                    href={repo.href}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium transition hover:underline ${accent.text}`}
                  >
                    <span>Open Repository</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </SmartLink>
                </div>
              )}
            </div>
          ))}
        </div>

        {repositories.accessNote && (
          <p className="mt-5 text-xs leading-relaxed text-white/50">{repositories.accessNote}</p>
        )}
      </div>
    </section>
  )
}

export function CaseStudyDemoDocsSection({ data }: CaseStudySectionProps) {
  const { demoDocs, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section id={demoDocs.id} className="scroll-mt-20 border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="13 · Live Demo & Documentation"
          title={demoDocs.heading}
          description={demoDocs.description}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {demoDocs.items.map((resource) => (
            <div
              key={resource.title}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${accent.text}`}>
                    {resource.label}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-white/60">
                    {resource.status}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-white">{resource.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{resource.detail}</p>
              </div>

              {resource.href && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <SmartLink
                    href={resource.href}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium transition hover:underline ${accent.text}`}
                  >
                    <span>Open Resource</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </SmartLink>
                </div>
              )}
            </div>
          ))}
        </div>

        {demoDocs.note && (
          <p className="mt-5 text-xs leading-relaxed text-white/50">{demoDocs.note}</p>
        )}
      </div>
    </section>
  )
}

export function CaseStudyRelatedSection({ data }: CaseStudySectionProps) {
  const { related, nav } = data

  return (
    <>
      <section
        id={related.id}
        className="scroll-mt-20 border-b border-white/10 bg-white/[0.015] px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="14 · Related Projects"
              title={related.heading}
              description={related.description}
            />
            <SmartLink
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/80 transition hover:border-white/35 hover:text-white"
            >
              <span>All Projects</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </SmartLink>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {related.items.map((item) => {
              const itemAccent = PROJECT_ACCENTS[item.accent]
              return (
                <SmartLink
                  key={item.href}
                  href={item.href}
                  className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition hover:-translate-y-0.5 ${itemAccent.hoverBorder}`}
                >
                  <div>
                    <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${itemAccent.text}`}>
                      {item.category}
                    </span>
                    <h3 className="mt-2.5 text-lg font-semibold text-white transition group-hover:text-indigo-200">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.summary}</p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-white/75 transition group-hover:text-white">
                    <span>Read Case Study</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </SmartLink>
              )
            })}
          </div>
        </div>
      </section>

      <PageNav prev={nav.prev} next={nav.next} />
    </>
  )
}
