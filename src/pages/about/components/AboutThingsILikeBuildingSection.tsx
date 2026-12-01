import SectionHeading from '../../../components/ui/SectionHeading'
import { aboutData } from '../data/about.data'

export default function AboutThingsILikeBuildingSection() {
  const { id, eyebrow, heading, items } = aboutData.me.building

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-indigo-400/40"
            >
              <span className="text-3xl text-indigo-400">{item.icon}</span>
              <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}