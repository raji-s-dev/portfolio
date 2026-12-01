import PageHeader from '../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import ActivityHeroSection from './components/ActivityHeroSection'
import ActivityGitHubPreviewSection from './components/ActivityGitHubPreviewSection'
import ActivityLeetCodePreviewSection from './components/ActivityLeetCodePreviewSection'
import ActivityLinkedInPreviewSection from './components/ActivityLinkedInPreviewSection'
import ActivityDeveloperMilestonesSection from './components/ActivityDeveloperMilestonesSection'

export default function ActivityPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <ActivityHeroSection />
      <ActivityGitHubPreviewSection />
      <ActivityLeetCodePreviewSection />
      <ActivityLinkedInPreviewSection />
      <ActivityDeveloperMilestonesSection />
    </>
  )
}
