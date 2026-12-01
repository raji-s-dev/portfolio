import ButtonLink from '../../../components/ui/ButtonLink'
import { homeData } from '../data/home.data'

export default function HomeHeroSection() {
  const { id, eyebrow, meta, heading, subheading, intro, tags, ctas } = homeData.hero

  return (
    <section id={id} className="relative isolate overflow-hidden border-b border-white/10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-32 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.12),transparent_60%)]" />
      </div>

      <div className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-400">{eyebrow}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-widest text-white/50">
            {meta.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          <h1 className="mt-8 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {heading}
          </h1>
          <h2 className="mt-5 max-w-2xl text-lg text-white/70 sm:text-xl">{subheading}</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-white/55">{intro}</p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            {ctas.map((cta) => (
              <ButtonLink key={cta.label} href={cta.href} variant={cta.variant}>
                {cta.label}
              </ButtonLink>
            ))}
          </div>
        </div>

        <div aria-hidden className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block">
          <div className="absolute inset-0 rotate-6 rounded-3xl border border-indigo-400/30 bg-indigo-500/10" />
          <div className="absolute inset-4 -rotate-3 rounded-3xl border border-violet-400/30 bg-violet-500/10" />
          <div className="absolute inset-10 flex items-center justify-center rounded-3xl border border-white/15 bg-linear-to-br from-indigo-500/30 to-violet-600/30 backdrop-blur">
            <span className="text-6xl font-bold tracking-tighter text-white">RS</span>
          </div>
        </div>
      </div>
    </section>
  )
}