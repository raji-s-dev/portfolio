import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import GpamateProjectOverviewSection from './components/GpamateProjectOverviewSection'
import GpamateGalleryScreenshotsSection from './components/GpamateGalleryScreenshotsSection'
import GpamateProblemStatementSection from './components/GpamateProblemStatementSection'
import GpamateGoalsObjectivesSection from './components/GpamateGoalsObjectivesSection'
import GpamateMyRoleContributionsSection from './components/GpamateMyRoleContributionsSection'
import GpamateFeaturesSection from './components/GpamateFeaturesSection'
import GpamateSystemArchitectureSection from './components/GpamateSystemArchitectureSection'
import GpamateTechStackSection from './components/GpamateTechStackSection'
import GpamateTechnicalImplementationSection from './components/GpamateTechnicalImplementationSection'
import GpamateEngineeringChallengesSection from './components/GpamateEngineeringChallengesSection'
import GpamateResultsAchievementsSection from './components/GpamateResultsAchievementsSection'
import GpamateGitHubRepositoriesSection from './components/GpamateGitHubRepositoriesSection'
import GpamateLiveDemoDocumentationSection from './components/GpamateLiveDemoDocumentationSection'
import GpamateRelatedProjectsSection from './components/GpamateRelatedProjectsSection'

export default function GpamatePage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <GpamateProjectOverviewSection />
      <GpamateGalleryScreenshotsSection />
      <GpamateProblemStatementSection />
      <GpamateGoalsObjectivesSection />
      <GpamateMyRoleContributionsSection />
      <GpamateFeaturesSection />
      <GpamateSystemArchitectureSection />
      <GpamateTechStackSection />
      <GpamateTechnicalImplementationSection />
      <GpamateEngineeringChallengesSection />
      <GpamateResultsAchievementsSection />
      <GpamateGitHubRepositoriesSection />
      <GpamateLiveDemoDocumentationSection />
      <GpamateRelatedProjectsSection />
    </>
  )
}
