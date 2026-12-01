import PageNav from '../../../components/ui/PageNav'
import { aboutData } from '../data/about.data'
import AboutLeadershipOpeningSection from './components/AboutLeadershipOpeningSection'
import AboutLeadershipMyApproachToOwnershipSection from './components/AboutLeadershipMyApproachToOwnershipSection'
import AboutLeadershipFeaturedLeadershipKCGGRSSection from './components/AboutLeadershipFeaturedLeadershipKCGGRSSection'
import AboutLeadershipUnderstandingTheProductSection from './components/AboutLeadershipUnderstandingTheProductSection'
import AboutLeadershipMyResponsibilitiesSection from './components/AboutLeadershipMyResponsibilitiesSection'
import AboutLeadershipTechnicalOwnershipSection from './components/AboutLeadershipTechnicalOwnershipSection'
import AboutLeadershipOtherProjectExperiencesSection from './components/AboutLeadershipOtherProjectExperiencesSection'
import AboutLeadershipWhatLeadershipHasTaughtMeSection from './components/AboutLeadershipWhatLeadershipHasTaughtMeSection'
import AboutLeadershipClosingSection from './components/AboutLeadershipClosingSection'

export default function AboutLeadershipPage() {
  return (
    <>
      <AboutLeadershipOpeningSection />
      <AboutLeadershipMyApproachToOwnershipSection />
      <AboutLeadershipFeaturedLeadershipKCGGRSSection />
      <AboutLeadershipUnderstandingTheProductSection />
      <AboutLeadershipMyResponsibilitiesSection />
      <AboutLeadershipTechnicalOwnershipSection />
      <AboutLeadershipOtherProjectExperiencesSection />
      <AboutLeadershipWhatLeadershipHasTaughtMeSection />
      <AboutLeadershipClosingSection />
      <PageNav {...aboutData.nav.leadership} />
    </>
  )
}