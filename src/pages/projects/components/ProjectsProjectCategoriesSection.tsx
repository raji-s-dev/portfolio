import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import { projectsData } from '../data/projects.data'
import type { ProjectCategoryId } from '../types/project.types'
import { PROJECT_ACCENTS } from './projectAccents'
import { ArrowRightIcon } from './ProjectIcons'

interface ProjectsProjectCategoriesSectionProps {
  activeCategory: ProjectCategoryId
  onSelectCategory: (category: ProjectCategoryId) => void
}

export default function ProjectsProjectCategoriesSection({
  activeCategory,
  onSelectCategory,
}: ProjectsProjectCategoriesSectionProps) {
  const { id, eyebrow, heading, description, items } = projectsData.categories

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const accent = PROJECT_ACCENTS[item.accent]
            const isActive = item.id !== 'labs' && activeCategory === item.id

            if (item.href) {
              return (
                <SmartLink
                  key={item.id}
                  href={item.href}
                  className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-0.5 ${accent.hoverBorder}`}
                >
                  <div>
                    <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${accent.text}`}>
                      Lab Collection
                    </span>
                    <h3 className="mt-2.5 text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.description}</p>
                  </div>
                  <span className={`mt-5 inline-flex items-center gap-1.5 text-xs font-medium ${accent.text}`}>
                    <span>{item.countLabel}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </SmartLink>
              )
            }

            const categoryId = item.id as ProjectCategoryId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCategory(isActive ? 'all' : categoryId)}
                aria-pressed={isActive}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 ${accent.ring} ${
                  isActive
                    ? `${accent.border} bg-white/[0.06]`
                    : `border-white/10 bg-white/[0.03] ${accent.hoverBorder}`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${accent.text}`}>
                      {item.countLabel}
                    </span>
                    {isActive && (
                      <span className={`h-2 w-2 rounded-full ${accent.dot}`} aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{item.description}</p>
                </div>
                <span className="mt-5 text-xs font-medium text-white/65 transition group-hover:text-white">
                  {isActive ? 'Showing filtered · Click to reset' : 'Filter case studies ↓'}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
