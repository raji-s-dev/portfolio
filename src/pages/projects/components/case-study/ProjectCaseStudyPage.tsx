import type { ProjectCaseStudyData } from '../../types/project.types'
import {
  CaseStudyFeaturesSection,
  CaseStudyGoalsSection,
  CaseStudyProblemSection,
  CaseStudyRoleSection,
} from './CaseStudyContextSections'
import {
  CaseStudyArchitectureSection,
  CaseStudyChallengesSection,
  CaseStudyImplementationSection,
  CaseStudyTechStackSection,
} from './CaseStudyEngineeringSections'
import CaseStudyGallerySection from './CaseStudyGallerySection'
import CaseStudyHeroOverview from './CaseStudyHeroOverview'
import {
  CaseStudyDemoDocsSection,
  CaseStudyRelatedSection,
  CaseStudyRepositoriesSection,
  CaseStudyResultsSection,
} from './CaseStudyOutcomesFooterSections'
import CaseStudySectionRail from './CaseStudySectionRail'

interface ProjectCaseStudyPageProps {
  data: ProjectCaseStudyData
}

export default function ProjectCaseStudyPage({ data }: ProjectCaseStudyPageProps) {
  return (
    <>
      <CaseStudyHeroOverview data={data} />
      <CaseStudySectionRail accent={data.accent} />
      <CaseStudyGallerySection data={data} />
      <CaseStudyProblemSection data={data} />
      <CaseStudyGoalsSection data={data} />
      <CaseStudyRoleSection data={data} />
      <CaseStudyFeaturesSection data={data} />
      <CaseStudyArchitectureSection data={data} />
      <CaseStudyTechStackSection data={data} />
      <CaseStudyImplementationSection data={data} />
      <CaseStudyChallengesSection data={data} />
      <CaseStudyResultsSection data={data} />
      <CaseStudyRepositoriesSection data={data} />
      <CaseStudyDemoDocsSection data={data} />
      <CaseStudyRelatedSection data={data} />
    </>
  )
}
