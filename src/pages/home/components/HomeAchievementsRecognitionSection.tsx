import SectionHeading from '../../../components/ui/SectionHeading'
import ButtonLink from '../../../components/ui/ButtonLink'
import { homeData } from '../data/home.data'

export default function HomeAchievementsRecognitionSection() {
  const { id, eyebrow, heading, description, cards, cta } = homeData.achievements

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition hover:-translate-y-1 hover:border-indigo-400/40"
            >
              <span className="inline-block rounded-full bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                {c.badge}
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-white">{c.title}</h3>
              <p className="mt-2 text-sm text-white/55">{c.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <ButtonLink href={cta.href} variant="primary">
            {cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}