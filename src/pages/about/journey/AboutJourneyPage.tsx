import PageNav from '../../../components/ui/PageNav'
import { aboutData } from '../data/about.data'
import AboutJourneyOpeningSection from './components/AboutJourneyOpeningSection'
import AboutJourneyJourneyTimelineSection from './components/AboutJourneyJourneyTimelineSection'
import AboutJourneyProjectsThatShapedMyJourneySection from './components/AboutJourneyProjectsThatShapedMyJourneySection'
import AboutJourneyThingsILearnedByBuildingSection from './components/AboutJourneyThingsILearnedByBuildingSection'
import AboutJourneyWhatSNextSection from './components/AboutJourneyWhatSNextSection'

export default function AboutJourneyPage() {
  return (
    <>
      <AboutJourneyOpeningSection />
      <AboutJourneyJourneyTimelineSection />
      <AboutJourneyProjectsThatShapedMyJourneySection />
      <AboutJourneyThingsILearnedByBuildingSection />
      <AboutJourneyWhatSNextSection />
      <PageNav {...aboutData.nav.journey} />
    </>
  )
}