import PageCta from '../../../../components/ui/PageCta'
import { aboutData } from '../../data/about.data'

export default function AboutLeadershipClosingSection() {
  const { id, heading, paragraphs, links } = aboutData.leadership.closing

  return <PageCta id={id} heading={heading} paragraphs={paragraphs} links={links} />
}