import { aboutData } from '../data/about.data'

export default function AboutHowIWorkSection() {
  const { id, eyebrow, heading, paragraphs } = aboutData.me.howIWork

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{heading}</h2>
        </div>

        <div className="space-y-5 border-l-2 border-indigo-400/40 pl-6 text-base leading-relaxed text-white/65">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}