import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import ButtonLink from '../../../components/ui/ButtonLink'
import { homeData } from '../data/home.data'
import type { WorkProject } from '../data/home.data'

function ProjectCard({ project, featured }: { project: WorkProject; featured: boolean }) {
  return (
    <SmartLink
      href={project.href}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-indigo-400/40 ${
        featured ? 'md:col-span-2 md:flex-row' : ''
      }`}
    >
      <div
        className={`relative flex items-end bg-linear-to-br p-5 ${project.gradient} ${
          featured ? 'h-44 md:h-auto md:w-2/5' : 'h-32'
        }`}
      >
        <span className="font-mono text-xs uppercase tracking-widest text-white/70">
          {project.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className={`font-semibold text-white ${featured ? 'text-2xl' : 'text-lg'}`}>
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/60">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li
              key={s}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/70"
            >
              {s}
            </li>
          ))}
        </ul>

        <span className="mt-auto pt-6 text-sm font-medium text-indigo-400 transition group-hover:text-indigo-300">
          {project.cta}
        </span>
      </div>
    </SmartLink>
  )
}

export default function HomeSelectedEngineeringWorkSection() {
  const { id, eyebrow, heading, description, projects, cta } = homeData.work

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} featured={i === 0} />
          ))}
        </div>

        <div className="mt-10">
          <ButtonLink href={cta.href} variant="primary">
            {cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}