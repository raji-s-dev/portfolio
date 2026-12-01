import PageHeader from '../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import ProjectsIntroductionSection from './components/ProjectsIntroductionSection'
import ProjectsProjectCategoriesSection from './components/ProjectsProjectCategoriesSection'
import ProjectsFeaturedProjectsSection from './components/ProjectsFeaturedProjectsSection'
import ProjectsClosingSection from './components/ProjectsClosingSection'

export default function ProjectsPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <ProjectsIntroductionSection />
      <ProjectsProjectCategoriesSection />
      <ProjectsFeaturedProjectsSection />
      <ProjectsClosingSection />
    </>
  )
}
