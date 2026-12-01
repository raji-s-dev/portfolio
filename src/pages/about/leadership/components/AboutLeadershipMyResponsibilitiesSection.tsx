import SectionHeading from '../../../../components/ui/SectionHeading'
import { aboutData } from '../../data/about.data'

export default function AboutLeadershipMyResponsibilitiesSection() {
  const { id, eyebrow, heading, items } = aboutData.leadership.responsibilities

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <article
              key={r.number}
              className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition hover:-translate-y-1 hover:border-indigo-400/40"
            >
              <span className="font-mono text-3xl font-bold text-indigo-400/70">{r.number}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}