import SectionHeading from '../../../../components/ui/SectionHeading'
import { aboutData } from '../../data/about.data'

export default function AboutLeadershipWhatLeadershipHasTaughtMeSection() {
  const { id, eyebrow, heading, paragraphs } = aboutData.leadership.taught

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-10 space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8 leading-relaxed text-white/70 md:p-10">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}