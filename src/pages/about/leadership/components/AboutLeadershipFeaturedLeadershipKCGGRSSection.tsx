import ButtonLink from '../../../../components/ui/ButtonLink'
import { aboutData } from '../../data/about.data'

export default function AboutLeadershipFeaturedLeadershipKCGGRSSection() {
  const { id, eyebrow, project, role, paragraphs, cta } = aboutData.leadership.featured

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-linear-to-br from-indigo-500/50 via-violet-500/20 to-transparent p-px">
          <div className="rounded-3xl bg-[#0d0d18] p-8 md:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{project}</h2>
            <p className="mt-2 text-sm text-indigo-200">{role}</p>

            <div className="mt-8 grid gap-5 text-sm leading-relaxed text-white/65 md:grid-cols-2">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8">
              <ButtonLink href={cta.href} variant="primary">
                {cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}