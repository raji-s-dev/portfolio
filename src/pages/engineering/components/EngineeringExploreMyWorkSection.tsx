import PageCta from '../../../components/ui/PageCta'
import { engineeringData } from '../data/engineering.data'

export default function EngineeringExploreMyWorkSection() {
  const { id, eyebrow, heading, paragraphs, links } = engineeringData.explore

  return (
    <div id={id} className="scroll-mt-20">
      <PageCta
        id={`${id}-cta`}
        eyebrow={eyebrow}
        heading={heading}
        paragraphs={paragraphs}
        links={links}
      />
    </div>
  )
}