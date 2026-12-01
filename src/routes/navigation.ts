import { ROUTES } from './paths'

export interface NavLinkItem {
  label: string
  path: string
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', path: ROUTES.home },
  { label: 'About', path: ROUTES.about },
  { label: 'Projects', path: ROUTES.projects },
  { label: 'Engineering', path: ROUTES.engineering },
  { label: 'Experience', path: ROUTES.experience },
  { label: 'Achievements', path: ROUTES.achievements },
  { label: 'Activity', path: ROUTES.activity },
  { label: 'Contact', path: ROUTES.contact },
]
