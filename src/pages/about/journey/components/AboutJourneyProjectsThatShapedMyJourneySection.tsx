import SectionHeading from '../../../../components/ui/SectionHeading'
import SmartLink from '../../../../components/ui/SmartLink'
import { aboutData } from '../../data/about.data'

export default function AboutJourneyProjectsThatShapedMyJourneySection() {
  const { id, eyebrow, heading, projects } = aboutData.journey.shaped

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <SmartLink
              key={p.name}
              href={p.href}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-indigo-400/40"
            >
              <span className="font-mono text-xs text-indigo-400">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-2 text-sm text-white/55">{p.represents}</p>
              <span className="mt-auto pt-5 text-sm text-indigo-400 group-hover:text-indigo-300">
                View project ↗
              </span>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  )
}