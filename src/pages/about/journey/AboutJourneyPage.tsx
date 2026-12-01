import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import AboutJourneyOpeningSection from './components/AboutJourneyOpeningSection'
import AboutJourneyJourneyTimelineSection from './components/AboutJourneyJourneyTimelineSection'
import AboutJourneyProjectsThatShapedMyJourneySection from './components/AboutJourneyProjectsThatShapedMyJourneySection'
import AboutJourneyThingsILearnedByBuildingSection from './components/AboutJourneyThingsILearnedByBuildingSection'
import AboutJourneyWhatSNextSection from './components/AboutJourneyWhatSNextSection'

export default function AboutJourneyPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <AboutJourneyOpeningSection />
      <AboutJourneyJourneyTimelineSection />
      <AboutJourneyProjectsThatShapedMyJourneySection />
      <AboutJourneyThingsILearnedByBuildingSection />
      <AboutJourneyWhatSNextSection />
    </>
  )
}
