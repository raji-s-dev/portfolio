import SectionHeading from '../../../../components/ui/SectionHeading'
import type { ProjectCaseStudyData } from '../../types/project.types'
import { PROJECT_ACCENTS } from '../projectAccents'
import { CheckIcon } from '../ProjectIcons'

interface CaseStudySectionProps {
  data: ProjectCaseStudyData
}

export function CaseStudyProblemSection({ data }: CaseStudySectionProps) {
  const { problem, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section id={problem.id} className="scroll-mt-20 border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="03 · Problem Statement"
          title={problem.heading}
          description={problem.description}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="space-y-4 leading-relaxed text-white/65">
            {problem.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
            {problem.points.map((point, index) => (
              <div
                key={point.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`font-mono text-xs ${accent.text}`}>0{index + 1}</span>
                  <h3 className="text-sm font-semibold text-white">{point.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{point.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CaseStudyGoalsSection({ data }: CaseStudySectionProps) {
  const { goals, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section
      id={goals.id}
      className="scroll-mt-20 border-b border-white/10 bg-white/[0.015] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="04 · Goals & Objectives"
          title={goals.heading}
          description={goals.description}
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {goals.items.map((goal, index) => (
            <li
              key={goal}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0b12] p-5 transition hover:border-white/20"
            >
              <span className={`font-mono text-xs ${accent.text}`}>Goal 0{index + 1}</span>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{goal}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CaseStudyRoleSection({ data }: CaseStudySectionProps) {
  const { role, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section id={role.id} className="scroll-mt-20 border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="05 · My Role & Contributions" title={role.heading} />

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
            <span className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${accent.badge}`}>
              {role.roleTitle}
            </span>
            <p className="mt-4 text-base leading-relaxed text-white/75">{role.summary}</p>
            {role.ownershipNote && (
              <p className="mt-5 rounded-xl border border-white/10 bg-[#0b0b12] p-4 text-xs leading-relaxed text-white/55">
                {role.ownershipNote}
              </p>
            )}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {role.contributions.map((item) => (
              <div
                key={item.area}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20"
              >
                <div className="flex items-start gap-2.5">
                  <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.area}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/60">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CaseStudyFeaturesSection({ data }: CaseStudySectionProps) {
  const { features, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section
      id={features.id}
      className="scroll-mt-20 border-b border-white/10 bg-white/[0.015] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="06 · Key Features"
          title={features.heading}
          description={features.description}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.items.map((feature) => (
            <article
              key={feature.title}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition hover:border-white/25"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold tracking-tight text-white">
                    {feature.title}
                  </h3>
                  {feature.tag && (
                    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${accent.badge}`}>
                      {feature.tag}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{feature.description}</p>
              </div>

              {feature.points && feature.points.length > 0 && (
                <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-white/70">
                      <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${accent.dot}`} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
