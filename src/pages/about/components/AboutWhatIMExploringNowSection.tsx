import SectionHeading from '../../../components/ui/SectionHeading'
import { aboutData } from '../data/about.data'

export default function AboutWhatIMExploringNowSection() {
  const { id, eyebrow, heading, paragraphs, topics } = aboutData.me.exploring

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-10 max-w-3xl space-y-4 leading-relaxed text-white/65">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          {topics.map((t) => (
            <li
              key={t}
              className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-200"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}