import PageHero from '../../../../components/ui/PageHero'
import { aboutData } from '../../data/about.data'

export default function AboutJourneyOpeningSection() {
  const { id, eyebrow, title, paragraphs, progression } = aboutData.journey.opening

  return (
    <PageHero id={id} eyebrow={eyebrow} title={title} paragraphs={paragraphs}>
      <ol className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-3">
        {progression.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              {step}
            </span>
            {i < progression.length - 1 && (
              <span aria-hidden className="text-indigo-400">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </PageHero>
  )
}