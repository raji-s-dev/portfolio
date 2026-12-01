import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import BusbroProjectOverviewSection from './components/BusbroProjectOverviewSection'
import BusbroGalleryScreenshotsSection from './components/BusbroGalleryScreenshotsSection'
import BusbroProblemStatementSection from './components/BusbroProblemStatementSection'
import BusbroGoalsObjectivesSection from './components/BusbroGoalsObjectivesSection'
import BusbroMyRoleContributionsSection from './components/BusbroMyRoleContributionsSection'
import BusbroFeaturesSection from './components/BusbroFeaturesSection'
import BusbroSystemArchitectureSection from './components/BusbroSystemArchitectureSection'
import BusbroTechStackSection from './components/BusbroTechStackSection'
import BusbroTechnicalImplementationSection from './components/BusbroTechnicalImplementationSection'
import BusbroEngineeringChallengesSection from './components/BusbroEngineeringChallengesSection'
import BusbroResultsAchievementsSection from './components/BusbroResultsAchievementsSection'
import BusbroGitHubRepositoriesSection from './components/BusbroGitHubRepositoriesSection'
import BusbroLiveDemoDocumentationSection from './components/BusbroLiveDemoDocumentationSection'
import BusbroRelatedProjectsSection from './components/BusbroRelatedProjectsSection'

export default function BusbroPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <BusbroProjectOverviewSection />
      <BusbroGalleryScreenshotsSection />
      <BusbroProblemStatementSection />
      <BusbroGoalsObjectivesSection />
      <BusbroMyRoleContributionsSection />
      <BusbroFeaturesSection />
      <BusbroSystemArchitectureSection />
      <BusbroTechStackSection />
      <BusbroTechnicalImplementationSection />
      <BusbroEngineeringChallengesSection />
      <BusbroResultsAchievementsSection />
      <BusbroGitHubRepositoriesSection />
      <BusbroLiveDemoDocumentationSection />
      <BusbroRelatedProjectsSection />
    </>
  )
}
