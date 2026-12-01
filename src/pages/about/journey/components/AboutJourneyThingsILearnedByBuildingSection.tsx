import SectionHeading from '../../../../components/ui/SectionHeading'
import { aboutData } from '../../data/about.data'

export default function AboutJourneyThingsILearnedByBuildingSection() {
  const { id, eyebrow, heading, items } = aboutData.journey.learned

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <ul className="mt-12 space-y-4">
          {items.map((item, i) => (
            <li
              key={item}
              className="flex gap-5 rounded-2xl border border-white/10 bg-[#0b0b12] p-6"
            >
              <span className="font-mono text-2xl font-bold text-violet-400/70">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="leading-relaxed text-white/75">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}