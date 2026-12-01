import { aboutData } from '../../data/about.data'

export default function AboutLeadershipTechnicalOwnershipSection() {
  const { id, eyebrow, heading, paragraphs, panelTitle, stack } = aboutData.leadership.technical

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{heading}</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-white/65">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07070d]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 text-xs text-white/40">{panelTitle}</span>
          </div>
          <ul className="space-y-2.5 p-5 font-mono text-sm">
            {stack.map((s) => (
              <li key={s} className="flex gap-3 text-white/75">
                <span aria-hidden className="text-emerald-400">
                  ›
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}