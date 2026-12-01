import PageHeader from '../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import NotFoundMessageSection from './components/NotFoundMessageSection'

export default function NotFoundPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <NotFoundMessageSection />
    </>
  )
}
