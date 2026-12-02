import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import { projectsData, type FeaturedProjectCard } from '../data/projects.data'
import type { ProjectCategoryId } from '../types/project.types'
import { PROJECT_ACCENTS } from './projectAccents'
import { ArrowRightIcon, ArrowUpRightIcon, GitHubMarkIcon, LockIcon } from './ProjectIcons'
import ProjectVisualPreview from './ProjectVisualPreview'

interface ProjectsFeaturedProjectsSectionProps {
  activeCategory: ProjectCategoryId
  onSelectCategory: (category: ProjectCategoryId) => void
}

function ProjectCard({
  project,
  wide = false,
}: {
  project: FeaturedProjectCard
  wide?: boolean
}) {
  const accent = PROJECT_ACCENTS[project.accent]
  const visibleStack = project.technologies.slice(0, wide ? 6 : 4)
  const extraCount = project.technologies.length - visibleStack.length

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b12] p-6 transition hover:-translate-y-0.5 ${accent.hoverBorder} ${
        wide ? 'lg:col-span-2 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:p-8' : ''
      }`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-linear-to-br opacity-50 blur-3xl transition duration-500 group-hover:opacity-90 ${accent.gradient}`}
      />

      <div className={wide ? 'lg:order-2' : ''}>
        <ProjectVisualPreview
          kind={project.visualKind}
          titleLabel={`${project.number} · ${project.slug}`}
          compact={!wide}
        />
      </div>

      <div className={`relative z-10 flex flex-col justify-between ${wide ? 'lg:order-1' : 'mt-6 flex-1'}`}>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`font-mono text-xs uppercase tracking-[0.18em] ${accent.text}`}>
              {project.number} · {project.categoryLabel}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              {project.name}
            </h3>
            {project.badge && (
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${accent.badge}`}>
                {project.badge}
              </span>
            )}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-white/65">{project.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {visibleStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/80"
              >
                {tech}
              </li>
            ))}
            {extraCount > 0 && (
              <li className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-white/50">
                +{extraCount}
              </li>
            )}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <SmartLink
            href={project.href}
            className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
          >
            <span>Explore Case Study</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </SmartLink>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <SmartLink
                href={project.liveUrl}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/75 transition hover:border-white/35 hover:text-white"
              >
                <span>Live</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </SmartLink>
            )}
            {project.repoUrl && (
              <SmartLink
                href={project.repoUrl}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/75 transition hover:border-white/35 hover:text-white"
              >
                <GitHubMarkIcon className="h-3.5 w-3.5" />
                <span>Code</span>
              </SmartLink>
            )}
            {project.repoPrivate && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11px] text-white/50">
                <LockIcon className="h-3 w-3" />
                <span>Private Repo</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function ProjectsFeaturedProjectsSection({
  activeCategory,
  onSelectCategory,
}: ProjectsFeaturedProjectsSectionProps) {
  const { id, eyebrow, heading, description, filters, items } = projectsData.featured

  const visibleProjects =
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.categories.includes(activeCategory))

  return (
    <section
      id={id}
      className="scroll-mt-20 border-b border-white/10 bg-white/[0.015] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const isSelected = activeCategory === filter.id
              const count =
                filter.id === 'all'
                  ? items.length
                  : items.filter((item) => item.categories.includes(filter.id)).length
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onSelectCategory(filter.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    isSelected
                      ? 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200'
                      : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter.label} ({count})
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              wide={Boolean(project.featured) && activeCategory === 'all' && index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
