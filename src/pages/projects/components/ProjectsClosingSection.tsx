import PageCta from '../../../components/ui/PageCta'
import { projectsData } from '../data/projects.data'

export default function ProjectsClosingSection() {
  const { id, eyebrow, heading, paragraphs, links } = projectsData.closing
  return <PageCta id={id} eyebrow={eyebrow} heading={heading} paragraphs={paragraphs} links={links} />
}
