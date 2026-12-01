import SectionHeading from '../../../components/ui/SectionHeading'
import { engineeringData } from '../data/engineering.data'

export default function EngineeringWhatIMFocusingOnNextSection() {
  const { id, eyebrow, heading, paragraphs, focus } = engineeringData.next

  return (
    <section id={id} className="scroll-mt-20 border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4 leading-relaxed text-white/65">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {focus.map((f) => (
              <li
                key={f.label}
                className="group rounded-2xl border border-white/10 bg-[#0b0b12] p-5 transition hover:-translate-y-1 hover:border-indigo-400/40"
              >
                <span className="text-2xl text-indigo-400 transition group-hover:scale-110 group-hover:text-violet-300">
                  {f.glyph}
                </span>
                <p className="mt-3 text-sm font-medium text-white/85">{f.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}