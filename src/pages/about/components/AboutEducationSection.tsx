import SectionHeading from '../../../components/ui/SectionHeading'
import { aboutData } from '../data/about.data'

export default function AboutEducationSection() {
  const { id, eyebrow, heading, college, location, degree, graduation, cgpa } = aboutData.me.education
  const percent = Math.min(100, (cgpa.value / cgpa.outOf) * 100)

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-12 grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:grid-cols-[1.4fr_1fr] md:p-10">
          <div>
            <h3 className="text-2xl font-semibold text-white">{college}</h3>
            <p className="mt-1 text-sm text-white/50">{location}</p>
            <p className="mt-6 text-white/80">{degree}</p>
            <p className="mt-1 text-sm text-indigo-300">{graduation}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6">
            <p className="text-xs uppercase tracking-widest text-white/40">{cgpa.label}</p>
            <p className="mt-2 text-4xl font-bold text-white">
              {cgpa.value}
              <span className="ml-1 text-lg font-normal text-white/40">/ {cgpa.outOf}</span>
            </p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-linear-to-r from-indigo-400 to-violet-500"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}