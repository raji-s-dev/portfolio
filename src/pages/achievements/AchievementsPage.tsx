import PageHeader from '../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import AchievementsHeroSection from './components/AchievementsHeroSection'
import AchievementsHighlightsSection from './components/AchievementsHighlightsSection'
import AchievementsExploreSection from './components/AchievementsExploreSection'
import AchievementsClosingSection from './components/AchievementsClosingSection'

export default function AchievementsPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <AchievementsHeroSection />
      <AchievementsHighlightsSection />
      <AchievementsExploreSection />
      <AchievementsClosingSection />
    </>
  )
}
