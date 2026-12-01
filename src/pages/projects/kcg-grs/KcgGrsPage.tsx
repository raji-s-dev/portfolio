import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import KcgGrsProjectOverviewSection from './components/KcgGrsProjectOverviewSection'
import KcgGrsGalleryScreenshotsSection from './components/KcgGrsGalleryScreenshotsSection'
import KcgGrsProblemStatementSection from './components/KcgGrsProblemStatementSection'
import KcgGrsGoalsObjectivesSection from './components/KcgGrsGoalsObjectivesSection'
import KcgGrsMyRoleContributionsSection from './components/KcgGrsMyRoleContributionsSection'
import KcgGrsFeaturesSection from './components/KcgGrsFeaturesSection'
import KcgGrsSystemArchitectureSection from './components/KcgGrsSystemArchitectureSection'
import KcgGrsTechStackSection from './components/KcgGrsTechStackSection'
import KcgGrsTechnicalImplementationSection from './components/KcgGrsTechnicalImplementationSection'
import KcgGrsEngineeringChallengesSection from './components/KcgGrsEngineeringChallengesSection'
import KcgGrsResultsAchievementsSection from './components/KcgGrsResultsAchievementsSection'
import KcgGrsGitHubRepositoriesSection from './components/KcgGrsGitHubRepositoriesSection'
import KcgGrsLiveDemoDocumentationSection from './components/KcgGrsLiveDemoDocumentationSection'
import KcgGrsRelatedProjectsSection from './components/KcgGrsRelatedProjectsSection'

export default function KcgGrsPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <KcgGrsProjectOverviewSection />
      <KcgGrsGalleryScreenshotsSection />
      <KcgGrsProblemStatementSection />
      <KcgGrsGoalsObjectivesSection />
      <KcgGrsMyRoleContributionsSection />
      <KcgGrsFeaturesSection />
      <KcgGrsSystemArchitectureSection />
      <KcgGrsTechStackSection />
      <KcgGrsTechnicalImplementationSection />
      <KcgGrsEngineeringChallengesSection />
      <KcgGrsResultsAchievementsSection />
      <KcgGrsGitHubRepositoriesSection />
      <KcgGrsLiveDemoDocumentationSection />
      <KcgGrsRelatedProjectsSection />
    </>
  )
}
