import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import ActivityLinkedinHeroSection from './components/ActivityLinkedinHeroSection'
import ActivityLinkedinRecentPostsSection from './components/ActivityLinkedinRecentPostsSection'

export default function ActivityLinkedinPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <ActivityLinkedinHeroSection />
      <ActivityLinkedinRecentPostsSection />
    </>
  )
}
