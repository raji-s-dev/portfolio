import { useEffect, useState } from 'react'
import { PROJECT_ACCENTS } from '../projectAccents'
import type { ProjectAccent } from '../../types/project.types'

interface CaseStudyRailItem {
  id: string
  number: string
  label: string
}

const CASE_STUDY_SECTIONS: CaseStudyRailItem[] = [
  { id: 'overview', number: '01', label: 'Overview' },
  { id: 'gallery', number: '02', label: 'Gallery' },
  { id: 'problem', number: '03', label: 'Problem' },
  { id: 'goals', number: '04', label: 'Goals' },
  { id: 'role', number: '05', label: 'My Role' },
  { id: 'features', number: '06', label: 'Features' },
  { id: 'architecture', number: '07', label: 'Architecture' },
  { id: 'stack', number: '08', label: 'Tech Stack' },
  { id: 'implementation', number: '09', label: 'Implementation' },
  { id: 'challenges', number: '10', label: 'Challenges' },
  { id: 'results', number: '11', label: 'Results' },
  { id: 'repositories', number: '12', label: 'GitHub' },
  { id: 'demo', number: '13', label: 'Demo & Docs' },
  { id: 'related', number: '14', label: 'Related' },
]

interface CaseStudySectionRailProps {
  accent: ProjectAccent
}

export default function CaseStudySectionRail({ accent }: CaseStudySectionRailProps) {
  const [activeId, setActiveId] = useState(CASE_STUDY_SECTIONS[0].id)
  const accentStyle = PROJECT_ACCENTS[accent]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    CASE_STUDY_SECTIONS.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Desktop right-side jump rail */}
      <nav
        aria-label="Case study sections"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 2xl:block"
      >
        <ul className="flex flex-col items-end gap-2.5">
          {CASE_STUDY_SECTIONS.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id}>
                <a href={`#${item.id}`} className="group flex items-center gap-2.5">
                  <span
                    className={`font-mono text-[11px] transition ${
                      isActive
                        ? 'text-white opacity-100'
                        : 'text-white/55 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {item.number} · {item.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all ${
                      isActive
                        ? `h-2 w-6 ${accentStyle.dot}`
                        : 'h-2 w-2 bg-white/25 group-hover:bg-white/60'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Compact scrollable section index bar below hero on smaller screens */}
      <nav
        aria-label="Jump to section"
        className="sticky top-14 z-20 border-b border-white/10 bg-[#0b0b12]/90 px-6 py-3 backdrop-blur 2xl:hidden"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CASE_STUDY_SECTIONS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] transition ${
                  isActive
                    ? `${accentStyle.badge}`
                    : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white'
                }`}
              >
                {item.number} {item.label}
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
