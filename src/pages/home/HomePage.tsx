import HomeHeroSection from './components/HomeHeroSection'
import HomeProfessionalIdentitySnapshotSection from './components/HomeProfessionalIdentitySnapshotSection'
import HomeSelectedEngineeringWorkSection from './components/HomeSelectedEngineeringWorkSection'
import HomeEngineeringCapabilitiesSection from './components/HomeEngineeringCapabilitiesSection'
import HomeProfessionalExperienceSection from './components/HomeProfessionalExperienceSection'
import HomeDeveloperActivitySection from './components/HomeDeveloperActivitySection'
import HomeAchievementsRecognitionSection from './components/HomeAchievementsRecognitionSection'

import HomeContactOpportunitiesSection from './components/HomeContactOpportunitiesSection'

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <HomeProfessionalIdentitySnapshotSection />
      <HomeSelectedEngineeringWorkSection />
      <HomeEngineeringCapabilitiesSection />
      <HomeProfessionalExperienceSection />
      <HomeDeveloperActivitySection />
      <HomeAchievementsRecognitionSection />
      <HomeContactOpportunitiesSection />
    </>
  )
}