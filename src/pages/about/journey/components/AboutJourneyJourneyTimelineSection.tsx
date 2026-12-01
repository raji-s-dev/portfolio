import SectionHeading from '../../../../components/ui/SectionHeading'
import SmartLink from '../../../../components/ui/SmartLink'
import { aboutData } from '../../data/about.data'

export default function AboutJourneyJourneyTimelineSection() {
  const { id, eyebrow, heading, note, steps } = aboutData.journey.timeline

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={note} />

        <ol className="relative mt-14 space-y-12 border-l border-white/15 pl-8 md:pl-12">
          {steps.map((s) => (
            <li key={s.number} className="relative">
              <span
                aria-hidden
                className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-2 border-indigo-400 bg-[#0b0b12] md:-left-[57px]"
              />

              <div className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6 md:p-8">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-3xl font-bold text-indigo-400/70">{s.number}</span>
                  <h3 className="text-xl font-semibold text-white">{s.title}</h3>
                </div>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/40">{s.phase}</p>

                <div className="mt-5 space-y-3 text-sm leading-relaxed text-white/65">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {s.tags && s.tags.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-white/40">{s.tagsLabel}:</span>
                    {s.tags.map((t) =>
                      t.href ? (
                        <SmartLink
                          key={t.label}
                          href={t.href}
                          className="rounded-md border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs text-indigo-200 transition hover:border-indigo-300"
                        >
                          {t.label} ↗
                        </SmartLink>
                      ) : (
                        <span
                          key={t.label}
                          className="rounded-md bg-white/5 px-2.5 py-0.5 text-xs text-white/70"
                        >
                          {t.label}
                        </span>
                      ),
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}