import PageHeader from '../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import AboutIntroductionSection from './components/AboutIntroductionSection'
import AboutThingsILikeBuildingSection from './components/AboutThingsILikeBuildingSection'
import AboutHowIWorkSection from './components/AboutHowIWorkSection'
import AboutEducationSection from './components/AboutEducationSection'
import AboutWhatIMExploringNowSection from './components/AboutWhatIMExploringNowSection'
import AboutOutsideTheEditorSection from './components/AboutOutsideTheEditorSection'
import AboutPageEndingSection from './components/AboutPageEndingSection'

export default function AboutPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <AboutIntroductionSection />
      <AboutThingsILikeBuildingSection />
      <AboutHowIWorkSection />
      <AboutEducationSection />
      <AboutWhatIMExploringNowSection />
      <AboutOutsideTheEditorSection />
      <AboutPageEndingSection />
    </>
  )
}
