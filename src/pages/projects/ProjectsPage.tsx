import { useState } from 'react'
import ProjectsClosingSection from './components/ProjectsClosingSection'
import ProjectsFeaturedProjectsSection from './components/ProjectsFeaturedProjectsSection'
import ProjectsIntroductionSection from './components/ProjectsIntroductionSection'
import ProjectsProjectCategoriesSection from './components/ProjectsProjectCategoriesSection'
import type { ProjectCategoryId } from './types/project.types'

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all')

  return (
    <>
      <ProjectsIntroductionSection />
      <ProjectsProjectCategoriesSection
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <ProjectsFeaturedProjectsSection
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <ProjectsClosingSection />
    </>
  )
}
