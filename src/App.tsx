import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import { ROUTES } from './routes/paths'

const HomePage = lazy(() => import('./pages/home/HomePage'))
const AboutPage = lazy(() => import('./pages/about/AboutPage'))
const AboutJourneyPage = lazy(() => import('./pages/about/journey/AboutJourneyPage'))
const AboutLeadershipPage = lazy(() => import('./pages/about/leadership/AboutLeadershipPage'))
const ProjectsPage = lazy(() => import('./pages/projects/ProjectsPage'))
const KcgGrsPage = lazy(() => import('./pages/projects/kcg-grs/KcgGrsPage'))
const BusbroPage = lazy(() => import('./pages/projects/busbro/BusbroPage'))
const GpamatePage = lazy(() => import('./pages/projects/gpamate/GpamatePage'))
const TymerPage = lazy(() => import('./pages/projects/tymer/TymerPage'))
const PolicybotPage = lazy(() => import('./pages/projects/policybot/PolicybotPage'))
const Icd10Page = lazy(() => import('./pages/projects/icd10-classification/Icd10Page'))
const BlindPage = lazy(() => import('./pages/projects/blind/BlindPage'))
const LabsPage = lazy(() => import('./pages/projects/labs/LabsPage'))
const EngineeringPage = lazy(() => import('./pages/engineering/EngineeringPage'))
const ExperiencePage = lazy(() => import('./pages/experience/ExperiencePage'))
const AchievementsPage = lazy(() => import('./pages/achievements/AchievementsPage'))
const HackathonsPage = lazy(() => import('./pages/achievements/hackathons/HackathonsPage'))
const CertificationsPage = lazy(() => import('./pages/achievements/certifications/CertificationsPage'))
const ActivityPage = lazy(() => import('./pages/activity/ActivityPage'))
const ActivityGithubPage = lazy(() => import('./pages/activity/github/ActivityGithubPage'))
const ActivityLeetcodePage = lazy(() => import('./pages/activity/leetcode/ActivityLeetcodePage'))
const ActivityLinkedinPage = lazy(() => import('./pages/activity/linkedin/ActivityLinkedinPage'))
const ContactPage = lazy(() => import('./pages/contact/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/not-found/NotFoundPage'))

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Home */}
        <Route path={ROUTES.home} element={<HomePage />} />

        {/* About */}
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.aboutJourney} element={<AboutJourneyPage />} />
        <Route path={ROUTES.aboutLeadership} element={<AboutLeadershipPage />} />

        {/* Projects */}
        <Route path={ROUTES.projects} element={<ProjectsPage />} />
        <Route path={ROUTES.projectKcgGrs} element={<KcgGrsPage />} />
        <Route path={ROUTES.projectBusbro} element={<BusbroPage />} />
        <Route path={ROUTES.projectGpamate} element={<GpamatePage />} />
        <Route path={ROUTES.projectTymer} element={<TymerPage />} />
        <Route path={ROUTES.projectPolicybot} element={<PolicybotPage />} />
        <Route path={ROUTES.projectIcd10} element={<Icd10Page />} />
        <Route path={ROUTES.projectBlind} element={<BlindPage />} />
        <Route path={ROUTES.projectLabs} element={<LabsPage />} />

        {/* Engineering */}
        <Route path={ROUTES.engineering} element={<EngineeringPage />} />

        {/* Experience */}
        <Route path={ROUTES.experience} element={<ExperiencePage />} />

        {/* Achievements */}
        <Route path={ROUTES.achievements} element={<AchievementsPage />} />
        <Route path={ROUTES.achievementsHackathons} element={<HackathonsPage />} />
        <Route path={ROUTES.achievementsCertifications} element={<CertificationsPage />} />

        {/* Activity */}
        <Route path={ROUTES.activity} element={<ActivityPage />} />
        <Route path={ROUTES.activityGithub} element={<ActivityGithubPage />} />
        <Route path={ROUTES.activityLeetcode} element={<ActivityLeetcodePage />} />
        <Route path={ROUTES.activityLinkedin} element={<ActivityLinkedinPage />} />

        {/* Contact */}
        <Route path={ROUTES.contact} element={<ContactPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
