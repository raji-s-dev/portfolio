import SectionHeading from '../../../components/ui/SectionHeading'
import ButtonLink from '../../../components/ui/ButtonLink'
import { homeData } from '../data/home.data'

export default function HomeProfessionalExperienceSection() {
  const { id, eyebrow, heading, description, entries, cta } = homeData.experience

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <ol className="relative mt-12 space-y-10 border-l border-white/15 pl-8">
          {entries.map((e) => (
            <li key={e.title} className="relative">
              <span
                aria-hidden
                className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-indigo-400 bg-[#0b0b12]"
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="rounded-full bg-indigo-500/15 px-3 py-0.5 text-xs text-indigo-300">
                  {e.kind}
                </span>
                <span className="text-xs text-white/40">{e.period}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-white">{e.title}</h3>
              <p className="text-sm text-white/50">{e.org}</p>
              <ul className="mt-4 space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-white/65">
                    <span aria-hidden className="text-indigo-400">›</span>
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <ButtonLink href={cta.href} variant="primary">
            {cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}