import SectionHeading from '../../../../components/ui/SectionHeading'
import SmartLink from '../../../../components/ui/SmartLink'
import { PROJECT_ACCENTS } from '../../components/projectAccents'
import { ExternalLinkIcon, GitHubMarkIcon } from '../../components/ProjectIcons'
import { labsData } from '../data/labs.data'

export default function LabsProjectCardsSection() {
  const { id, eyebrow, heading, description, items } = labsData.cards

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const accent = PROJECT_ACCENTS[item.accent]

            return (
              <article
                key={item.name}
                className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-0.5 ${accent.hoverBorder}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-xs uppercase tracking-[0.18em] ${accent.text}`}>
                      {item.number} · {item.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                    {item.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">{item.summary}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 bg-[#0b0b12] px-2.5 py-1 text-[11px] text-white/75"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-white/45">{item.statusNote}</span>

                    <div className="flex items-center gap-2">
                      {item.liveUrl && (
                        <SmartLink
                          href={item.liveUrl}
                          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition ${accent.badge}`}
                        >
                          <span>Visit Site</span>
                          <ExternalLinkIcon className="h-3 w-3" />
                        </SmartLink>
                      )}
                      {item.repoUrl && (
                        <SmartLink
                          href={item.repoUrl}
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-xs text-white/75 transition hover:border-white/35 hover:text-white"
                        >
                          <GitHubMarkIcon className="h-3 w-3" />
                          <span>Repo</span>
                        </SmartLink>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
