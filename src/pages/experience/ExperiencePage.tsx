import PageHeader from '../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import ExperienceIntroductionSection from './components/ExperienceIntroductionSection'
import ExperienceBuddiAIInternshipSection from './components/ExperienceBuddiAIInternshipSection'
import ExperiencePolicyBotHighlightSection from './components/ExperiencePolicyBotHighlightSection'
import ExperienceProjectOwnershipSection from './components/ExperienceProjectOwnershipSection'
import ExperienceWhatSNextSection from './components/ExperienceWhatSNextSection'

export default function ExperiencePage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <ExperienceIntroductionSection />
      <ExperienceBuddiAIInternshipSection />
      <ExperiencePolicyBotHighlightSection />
      <ExperienceProjectOwnershipSection />
      <ExperienceWhatSNextSection />
    </>
  )
}
