import PageHeader from '../../../components/ui/PageHeader'
import { pageMeta } from './data/page.meta'
import HackathonsHeroSection from './components/HackathonsHeroSection'
import HackathonsPALSTurboTech2025Section from './components/HackathonsPALSTurboTech2025Section'
import HackathonsNexathon2024Section from './components/HackathonsNexathon2024Section'
import HackathonsClosingSection from './components/HackathonsClosingSection'

export default function HackathonsPage() {
  return (
    <>
      <PageHeader meta={pageMeta} />
      <HackathonsHeroSection />
      <HackathonsPALSTurboTech2025Section />
      <HackathonsNexathon2024Section />
      <HackathonsClosingSection />
    </>
  )
}
