import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import BlindProjectOverviewSection from './components/BlindProjectOverviewSection'
import BlindGalleryScreenshotsSection from './components/BlindGalleryScreenshotsSection'
import BlindProblemStatementSection from './components/BlindProblemStatementSection'
import BlindGoalsObjectivesSection from './components/BlindGoalsObjectivesSection'
import BlindMyRoleContributionsSection from './components/BlindMyRoleContributionsSection'
import BlindFeaturesSection from './components/BlindFeaturesSection'
import BlindSystemArchitectureSection from './components/BlindSystemArchitectureSection'
import BlindTechStackSection from './components/BlindTechStackSection'
import BlindTechnicalImplementationSection from './components/BlindTechnicalImplementationSection'
import BlindEngineeringChallengesSection from './components/BlindEngineeringChallengesSection'
import BlindResultsAchievementsSection from './components/BlindResultsAchievementsSection'
import BlindGitHubRepositoriesSection from './components/BlindGitHubRepositoriesSection'
import BlindLiveDemoDocumentationSection from './components/BlindLiveDemoDocumentationSection'
import BlindRelatedProjectsSection from './components/BlindRelatedProjectsSection'

export default function BlindPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <BlindProjectOverviewSection />
      <BlindGalleryScreenshotsSection />
      <BlindProblemStatementSection />
      <BlindGoalsObjectivesSection />
      <BlindMyRoleContributionsSection />
      <BlindFeaturesSection />
      <BlindSystemArchitectureSection />
      <BlindTechStackSection />
      <BlindTechnicalImplementationSection />
      <BlindEngineeringChallengesSection />
      <BlindResultsAchievementsSection />
      <BlindGitHubRepositoriesSection />
      <BlindLiveDemoDocumentationSection />
      <BlindRelatedProjectsSection />
    </>
  )
}
