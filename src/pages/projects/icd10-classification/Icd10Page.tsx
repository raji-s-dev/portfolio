import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import Icd10ProjectOverviewSection from './components/Icd10ProjectOverviewSection'
import Icd10GalleryScreenshotsSection from './components/Icd10GalleryScreenshotsSection'
import Icd10ProblemStatementSection from './components/Icd10ProblemStatementSection'
import Icd10GoalsObjectivesSection from './components/Icd10GoalsObjectivesSection'
import Icd10MyRoleContributionsSection from './components/Icd10MyRoleContributionsSection'
import Icd10FeaturesSection from './components/Icd10FeaturesSection'
import Icd10SystemArchitectureSection from './components/Icd10SystemArchitectureSection'
import Icd10TechStackSection from './components/Icd10TechStackSection'
import Icd10TechnicalImplementationSection from './components/Icd10TechnicalImplementationSection'
import Icd10EngineeringChallengesSection from './components/Icd10EngineeringChallengesSection'
import Icd10ResultsAchievementsSection from './components/Icd10ResultsAchievementsSection'
import Icd10GitHubRepositoriesSection from './components/Icd10GitHubRepositoriesSection'
import Icd10LiveDemoDocumentationSection from './components/Icd10LiveDemoDocumentationSection'
import Icd10RelatedProjectsSection from './components/Icd10RelatedProjectsSection'

export default function Icd10Page() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <Icd10ProjectOverviewSection />
      <Icd10GalleryScreenshotsSection />
      <Icd10ProblemStatementSection />
      <Icd10GoalsObjectivesSection />
      <Icd10MyRoleContributionsSection />
      <Icd10FeaturesSection />
      <Icd10SystemArchitectureSection />
      <Icd10TechStackSection />
      <Icd10TechnicalImplementationSection />
      <Icd10EngineeringChallengesSection />
      <Icd10ResultsAchievementsSection />
      <Icd10GitHubRepositoriesSection />
      <Icd10LiveDemoDocumentationSection />
      <Icd10RelatedProjectsSection />
    </>
  )
}
