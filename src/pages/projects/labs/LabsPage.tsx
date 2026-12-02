import LabsClosingSection from './components/LabsClosingSection'
import LabsIntroductionSection from './components/LabsIntroductionSection'
import LabsProjectCardsSection from './components/LabsProjectCardsSection'

export default function LabsPage() {
  return (
    <>
      <LabsIntroductionSection />
      <LabsProjectCardsSection />
      <LabsClosingSection />
    </>
  )
}
