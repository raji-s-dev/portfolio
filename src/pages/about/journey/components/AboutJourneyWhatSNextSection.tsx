import PageCta from '../../../../components/ui/PageCta'
import { aboutData } from '../../data/about.data'

export default function AboutJourneyWhatSNextSection() {
  const { id, eyebrow, heading, paragraphs, links } = aboutData.journey.next

  return <PageCta id={id} eyebrow={eyebrow} heading={heading} paragraphs={paragraphs} links={links} />
}