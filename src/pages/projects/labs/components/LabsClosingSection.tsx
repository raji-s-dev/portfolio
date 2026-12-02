import PageCta from '../../../../components/ui/PageCta'
import PageNav from '../../../../components/ui/PageNav'
import { labsData } from '../data/labs.data'

export default function LabsClosingSection() {
  const { id, eyebrow, heading, paragraphs, links } = labsData.closing
  return (
    <>
      <PageCta id={id} eyebrow={eyebrow} heading={heading} paragraphs={paragraphs} links={links} />
      <PageNav prev={labsData.nav.prev} next={labsData.nav.next} />
    </>
  )
}
