import PageHero from '../../../components/ui/PageHero'
import { engineeringData } from '../data/engineering.data'
import { ACCENTS } from './accents'
import StackDiagram from './StackDiagram'

export default function EngineeringHeroSection() {
  const { id, eyebrow, title, paragraphs, jumpLabel } = engineeringData.hero
  const areas = engineeringData.areas

  return (
    <PageHero
      id={id}
      eyebrow={eyebrow}
      title={title}
      paragraphs={paragraphs}
      aside={<StackDiagram />}
    >
      <div className="mt-10">
        <p className="text-xs uppercase tracking-widest text-white/40">{jumpLabel}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {areas.map((area) => (
            <li key={area.id}>
              <a
                href={`#${area.id}`}
                className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75 transition ${ACCENTS[area.accent].hoverBorder} hover:text-white`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${ACCENTS[area.accent].dot}`} />
                {area.number} · {area.short}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </PageHero>
  )
}