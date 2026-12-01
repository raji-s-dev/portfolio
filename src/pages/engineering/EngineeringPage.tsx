import SectionRail from './components/SectionRail'
import EngineeringHeroSection from './components/EngineeringHeroSection'
import EngineeringFrontendEngineeringSection from './components/EngineeringFrontendEngineeringSection'
import EngineeringBackendEngineeringSection from './components/EngineeringBackendEngineeringSection'
import EngineeringDatabaseEngineeringSection from './components/EngineeringDatabaseEngineeringSection'
import EngineeringAIMachineLearningSection from './components/EngineeringAIMachineLearningSection'
import EngineeringDevOpsInfrastructureSection from './components/EngineeringDevOpsInfrastructureSection'
import EngineeringSystemDesignArchitectureSection from './components/EngineeringSystemDesignArchitectureSection'
import EngineeringHowIApproachEngineeringSection from './components/EngineeringHowIApproachEngineeringSection'
import EngineeringWhatIMFocusingOnNextSection from './components/EngineeringWhatIMFocusingOnNextSection'
import EngineeringExploreMyWorkSection from './components/EngineeringExploreMyWorkSection'

export default function EngineeringPage() {
  return (
    <>
      <SectionRail />
      <EngineeringHeroSection />
      <EngineeringFrontendEngineeringSection />
      <EngineeringBackendEngineeringSection />
      <EngineeringDatabaseEngineeringSection />
      <EngineeringAIMachineLearningSection />
      <EngineeringDevOpsInfrastructureSection />
      <EngineeringSystemDesignArchitectureSection />
      <EngineeringHowIApproachEngineeringSection />
      <EngineeringWhatIMFocusingOnNextSection />
      <EngineeringExploreMyWorkSection />
    </>
  )
}