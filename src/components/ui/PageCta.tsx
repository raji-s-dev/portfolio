import ButtonLink from './ButtonLink'

interface PageCtaProps {
  id: string
  eyebrow?: string
  heading: string
  paragraphs: string[]
  links: { label: string; href: string; variant?: 'primary' | 'ghost' }[]
}

export default function PageCta({ id, eyebrow, heading, paragraphs, links }: PageCtaProps) {
  return (
    <section id={id} className="relative isolate overflow-hidden border-b border-white/10 px-6 py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl text-center">
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">{eyebrow}</p>
        )}
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{heading}</h2>
        <div className="mt-5 space-y-3 leading-relaxed text-white/60">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <ButtonLink key={l.label} href={l.href} variant={l.variant}>
              {l.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  )
}