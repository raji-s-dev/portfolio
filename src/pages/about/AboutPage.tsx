import PageNav from '../../components/ui/PageNav'
import { aboutData } from './data/about.data'
import AboutIntroductionSection from './components/AboutIntroductionSection'
import AboutThingsILikeBuildingSection from './components/AboutThingsILikeBuildingSection'
import AboutHowIWorkSection from './components/AboutHowIWorkSection'
import AboutEducationSection from './components/AboutEducationSection'
import AboutWhatIMExploringNowSection from './components/AboutWhatIMExploringNowSection'
import AboutPageEndingSection from './components/AboutPageEndingSection'

export default function AboutPage() {
  return (
    <>
      <AboutIntroductionSection />
      <AboutThingsILikeBuildingSection />
      <AboutHowIWorkSection />
      <AboutEducationSection />
      <AboutWhatIMExploringNowSection />
      <AboutPageEndingSection />
      <PageNav {...aboutData.nav.about} />
    </>
  )
}