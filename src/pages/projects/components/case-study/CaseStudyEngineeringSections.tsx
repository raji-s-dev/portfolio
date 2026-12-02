import SectionHeading from '../../../../components/ui/SectionHeading'
import type { ProjectCaseStudyData } from '../../types/project.types'
import { PROJECT_ACCENTS } from '../projectAccents'
import { LayersIcon } from '../ProjectIcons'

interface CaseStudySectionProps {
  data: ProjectCaseStudyData
}

export function CaseStudyArchitectureSection({ data }: CaseStudySectionProps) {
  const { architecture, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section
      id={architecture.id}
      className="scroll-mt-20 border-b border-white/10 px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="07 · System Architecture"
          title={architecture.heading}
          description={architecture.description}
        />

        {/* Optional authentic diagram image (e.g. BusBro system-architecture.png) */}
        {architecture.diagramImageSrc && (
          <figure className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
            <div className="overflow-hidden rounded-2xl bg-white p-4 sm:p-6">
              <img
                src={architecture.diagramImageSrc}
                alt={architecture.diagramImageAlt ?? `${data.name} system architecture diagram`}
                className="mx-auto h-auto max-h-[420px] w-full object-contain"
              />
            </div>
            {architecture.diagramCaption && (
              <figcaption className="mt-3 text-center text-xs text-white/55">
                {architecture.diagramCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Layered interactive architecture topology */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-3">
            {architecture.layers.map((layer, layerIndex) => (
              <div
                key={layer.layer}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="flex items-center gap-2">
                  <LayersIcon className={`h-4 w-4 ${accent.text}`} />
                  <span className={`font-mono text-xs uppercase tracking-[0.2em] ${accent.text}`}>
                    Layer 0{layerIndex + 1} · {layer.layer}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {layer.nodes.map((node) => (
                    <div
                      key={node.name}
                      className="rounded-xl border border-white/10 bg-[#0b0b12] p-3.5"
                    >
                      <p className="text-sm font-semibold text-white">{node.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/60">{node.role}</p>
                      {node.tech && (
                        <p className={`mt-2 font-mono text-[10px] ${accent.text}`}>{node.tech}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Request / Execution Flow Timeline */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
              {architecture.flowTitle}
            </h3>

            <ol className="mt-5 space-y-4">
              {architecture.flowSteps.map((flow) => (
                <li key={flow.step} className="flex gap-3.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${accent.badge}`}
                  >
                    {flow.step}
                  </span>
                  <div className="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0">
                    <p className="text-sm font-semibold text-white">{flow.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">{flow.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            {architecture.note && (
              <p className="mt-5 rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 text-xs text-white/55">
                {architecture.note}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CaseStudyTechStackSection({ data }: CaseStudySectionProps) {
  const { techStack, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section
      id={techStack.id}
      className="scroll-mt-20 border-b border-white/10 bg-white/[0.015] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="08 · Tech Stack"
          title={techStack.heading}
          description={techStack.description}
        />

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b12]">
          <dl className="divide-y divide-white/10">
            {techStack.rows.map((row) => (
              <div
                key={row.area}
                className="grid gap-3 px-6 py-4 sm:grid-cols-[220px_1fr] sm:items-center"
              >
                <dt className={`font-mono text-xs uppercase tracking-[0.18em] ${accent.text}`}>
                  {row.area}
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {row.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export function CaseStudyImplementationSection({ data }: CaseStudySectionProps) {
  const { implementation, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section
      id={implementation.id}
      className="scroll-mt-20 border-b border-white/10 px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="09 · Technical Implementation"
          title={implementation.heading}
          description={implementation.description}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {implementation.topics.map((topic, index) => (
            <article
              key={topic.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20"
            >
              <p className={`font-mono text-xs ${accent.text}`}>Module 0{index + 1}</p>
              <h3 className="mt-2 text-base font-semibold text-white">{topic.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/65">{topic.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CaseStudyChallengesSection({ data }: CaseStudySectionProps) {
  const { challenges, accent: accentKey } = data
  const accent = PROJECT_ACCENTS[accentKey]

  return (
    <section
      id={challenges.id}
      className="scroll-mt-20 border-b border-white/10 bg-white/[0.015] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="10 · Engineering Challenges"
          title={challenges.heading}
          description={challenges.description}
        />

        <div className="mt-10 space-y-4">
          {challenges.items.map((item, index) => (
            <article
              key={item.challenge}
              className="grid gap-5 rounded-2xl border border-white/10 bg-[#0b0b12] p-6 lg:grid-cols-3"
            >
              <div>
                <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${accent.text}`}>
                  Challenge 0{index + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold text-white">{item.challenge}</h3>
              </div>

              <div className="border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  Approach
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.approach}</p>
              </div>

              <div className="border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">
                  Outcome
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
