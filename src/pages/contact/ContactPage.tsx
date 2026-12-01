import PageHeader from '../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import ContactHeroSection from './components/ContactHeroSection'
import ContactContactDetailsSection from './components/ContactContactDetailsSection'
import ContactFindMeOnlineSection from './components/ContactFindMeOnlineSection'
import ContactContactFormSection from './components/ContactContactFormSection'
import ContactClosingSection from './components/ContactClosingSection'

export default function ContactPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <ContactHeroSection />
      <ContactContactDetailsSection />
      <ContactFindMeOnlineSection />
      <ContactContactFormSection />
      <ContactClosingSection />
    </>
  )
}
