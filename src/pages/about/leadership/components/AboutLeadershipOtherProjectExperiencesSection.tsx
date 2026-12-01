import SectionHeading from '../../../../components/ui/SectionHeading'
import SmartLink from '../../../../components/ui/SmartLink'
import { aboutData } from '../../data/about.data'

export default function AboutLeadershipOtherProjectExperiencesSection() {
  const { id, eyebrow, heading, items } = aboutData.leadership.others

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((o) => (
            <SmartLink
              key={o.name}
              href={o.href}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition hover:-translate-y-1 hover:border-indigo-400/40"
            >
              <h3 className="text-lg font-semibold text-white">{o.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{o.text}</p>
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