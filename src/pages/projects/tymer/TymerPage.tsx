import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import TymerProjectOverviewSection from './components/TymerProjectOverviewSection'
import TymerGalleryScreenshotsSection from './components/TymerGalleryScreenshotsSection'
import TymerProblemStatementSection from './components/TymerProblemStatementSection'
import TymerGoalsObjectivesSection from './components/TymerGoalsObjectivesSection'
import TymerMyRoleContributionsSection from './components/TymerMyRoleContributionsSection'
import TymerFeaturesSection from './components/TymerFeaturesSection'
import TymerSystemArchitectureSection from './components/TymerSystemArchitectureSection'
import TymerTechStackSection from './components/TymerTechStackSection'
import TymerTechnicalImplementationSection from './components/TymerTechnicalImplementationSection'
import TymerEngineeringChallengesSection from './components/TymerEngineeringChallengesSection'
import TymerResultsAchievementsSection from './components/TymerResultsAchievementsSection'
import TymerGitHubRepositoriesSection from './components/TymerGitHubRepositoriesSection'
import TymerLiveDemoDocumentationSection from './components/TymerLiveDemoDocumentationSection'
import TymerRelatedProjectsSection from './components/TymerRelatedProjectsSection'

export default function TymerPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <TymerProjectOverviewSection />
      <TymerGalleryScreenshotsSection />
      <TymerProblemStatementSection />
      <TymerGoalsObjectivesSection />
      <TymerMyRoleContributionsSection />
      <TymerFeaturesSection />
      <TymerSystemArchitectureSection />
      <TymerTechStackSection />
      <TymerTechnicalImplementationSection />
      <TymerEngineeringChallengesSection />
      <TymerResultsAchievementsSection />
      <TymerGitHubRepositoriesSection />
      <TymerLiveDemoDocumentationSection />
      <TymerRelatedProjectsSection />
    </>
  )
}
