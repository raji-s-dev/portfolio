import { engineeringData } from '../data/engineering.data'

export default function EngineeringHowIApproachEngineeringSection() {
  const { id, eyebrow, heading, paragraphs, lensLabel, lenses } = engineeringData.approach

  return (
    <section id={id} className="scroll-mt-20 border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{heading}</h2>

          {/* Lens loop */}
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-widest text-white/40">{lensLabel}</p>
            <ol className="mt-5 grid grid-cols-2 gap-3">
              {lenses.map((lens, i) => (
                <li
                  key={lens}
                  className="relative rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-4 py-3 text-sm text-indigo-100"
                >
                  <span className="font-mono text-xs text-indigo-300/70">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mt-0.5 block font-medium">{lens}</span>
                  <span
                    aria-hidden
                    className="absolute right-3 top-3 h-2 w-2 animate-pulse rounded-full bg-indigo-400"
                    style={{ animationDelay: `${i * 250}ms` }}
                  />
                </li>
              ))}
            </ol>
            <p aria-hidden className="mt-4 text-center text-xs text-white/30">
              ↻ one complete picture
            </p>
          </div>
        </div>

        <div className="space-y-5 border-l-2 border-indigo-400/40 pl-6 leading-relaxed text-white/65">
          {paragraphs.map((p, i) => (
            <p key={p} className={i === 0 ? 'text-lg text-white/85' : ''}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}