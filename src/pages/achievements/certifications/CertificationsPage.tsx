import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import CertificationsHeroSection from './components/CertificationsHeroSection'
import CertificationsCertificationCardSection from './components/CertificationsCertificationCardSection'
import CertificationsClosingSection from './components/CertificationsClosingSection'

export default function CertificationsPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <CertificationsHeroSection />
      <CertificationsCertificationCardSection />
      <CertificationsClosingSection />
    </>
  )
}
