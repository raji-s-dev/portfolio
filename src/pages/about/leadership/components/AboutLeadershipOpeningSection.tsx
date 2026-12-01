import PageHero from '../../../../components/ui/PageHero'
import { aboutData } from '../../data/about.data'

export default function AboutLeadershipOpeningSection() {
  const { id, eyebrow, title, paragraphs, badges } = aboutData.leadership.opening

  return (
    <PageHero id={id} eyebrow={eyebrow} title={title} paragraphs={paragraphs}>
      <ul className="mt-8 flex flex-wrap gap-2">
        {badges.map((b) => (
          <li
            key={b}
            className="rounded-full bg-indigo-500/20 px-4 py-1.5 text-sm font-medium text-indigo-200"
          >
            {b}
          </li>
        ))}
      </ul>
    </PageHero>
  )
}