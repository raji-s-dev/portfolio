import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import LabsIntroductionSection from './components/LabsIntroductionSection'
import LabsProjectCardsSection from './components/LabsProjectCardsSection'
import LabsClosingSection from './components/LabsClosingSection'

export default function LabsPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <LabsIntroductionSection />
      <LabsProjectCardsSection />
      <LabsClosingSection />
    </>
  )
}
