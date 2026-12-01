import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import ActivityLeetcodeHeroSection from './components/ActivityLeetcodeHeroSection'
import ActivityLeetcodeLiveDataSection from './components/ActivityLeetcodeLiveDataSection'

export default function ActivityLeetcodePage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <ActivityLeetcodeHeroSection />
      <ActivityLeetcodeLiveDataSection />
    </>
  )
}
