import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import ActivityGithubHeroSection from './components/ActivityGithubHeroSection'
import ActivityGithubLiveDataSection from './components/ActivityGithubLiveDataSection'

export default function ActivityGithubPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <ActivityGithubHeroSection />
      <ActivityGithubLiveDataSection />
    </>
  )
}
