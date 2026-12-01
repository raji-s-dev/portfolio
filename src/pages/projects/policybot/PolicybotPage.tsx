import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import PolicybotProjectOverviewSection from './components/PolicybotProjectOverviewSection'
import PolicybotGalleryScreenshotsSection from './components/PolicybotGalleryScreenshotsSection'
import PolicybotProblemStatementSection from './components/PolicybotProblemStatementSection'
import PolicybotGoalsObjectivesSection from './components/PolicybotGoalsObjectivesSection'
import PolicybotMyRoleContributionsSection from './components/PolicybotMyRoleContributionsSection'
import PolicybotFeaturesSection from './components/PolicybotFeaturesSection'
import PolicybotSystemArchitectureSection from './components/PolicybotSystemArchitectureSection'
import PolicybotTechStackSection from './components/PolicybotTechStackSection'
import PolicybotTechnicalImplementationSection from './components/PolicybotTechnicalImplementationSection'
import PolicybotEngineeringChallengesSection from './components/PolicybotEngineeringChallengesSection'
import PolicybotResultsAchievementsSection from './components/PolicybotResultsAchievementsSection'
import PolicybotGitHubRepositoriesSection from './components/PolicybotGitHubRepositoriesSection'
import PolicybotLiveDemoDocumentationSection from './components/PolicybotLiveDemoDocumentationSection'
import PolicybotRelatedProjectsSection from './components/PolicybotRelatedProjectsSection'

export default function PolicybotPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <PolicybotProjectOverviewSection />
      <PolicybotGalleryScreenshotsSection />
      <PolicybotProblemStatementSection />
      <PolicybotGoalsObjectivesSection />
      <PolicybotMyRoleContributionsSection />
      <PolicybotFeaturesSection />
      <PolicybotSystemArchitectureSection />
      <PolicybotTechStackSection />
      <PolicybotTechnicalImplementationSection />
      <PolicybotEngineeringChallengesSection />
      <PolicybotResultsAchievementsSection />
      <PolicybotGitHubRepositoriesSection />
      <PolicybotLiveDemoDocumentationSection />
      <PolicybotRelatedProjectsSection />
    </>
  )
}
