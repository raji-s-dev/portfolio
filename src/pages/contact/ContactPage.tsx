import ContactClosingSection from './components/ContactClosingSection'
import ContactContactDetailsSection from './components/ContactContactDetailsSection'
import ContactContactFormSection from './components/ContactContactFormSection'
import ContactFindMeOnlineSection from './components/ContactFindMeOnlineSection'
import ContactHeroSection from './components/ContactHeroSection'

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactContactDetailsSection />
      <ContactFindMeOnlineSection />
      <ContactContactFormSection />
      <ContactClosingSection />
    </>
  )
}
