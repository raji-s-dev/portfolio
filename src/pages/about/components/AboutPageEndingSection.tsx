import PageCta from '../../../components/ui/PageCta'
import { aboutData } from '../data/about.data'

export default function AboutPageEndingSection() {
  const { id, heading, paragraphs, links } = aboutData.me.ending

  return <PageCta id={id} heading={heading} paragraphs={paragraphs} links={links} />
}