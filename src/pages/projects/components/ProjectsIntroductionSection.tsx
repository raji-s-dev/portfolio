import ButtonLink from '../../../components/ui/ButtonLink'
import PageHero from '../../../components/ui/PageHero'
import { projectsData } from '../data/projects.data'

export default function ProjectsIntroductionSection() {
  const { id, eyebrow, heading, paragraphs, actions, snapshot } = projectsData.intro

  return (
    <PageHero
      id={id}
      eyebrow={eyebrow}
      title={heading}
      paragraphs={paragraphs}
      aside={
        <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
            {snapshot.eyebrow}
          </p>
          <dl className="mt-5 space-y-4">
            {snapshot.items.map((item, idx) => (
              <div key={item.label} className={idx > 0 ? 'border-t border-white/10 pt-4' : ''}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-white/85">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      }
    >
      <div className="mt-9 flex flex-wrap gap-3">
        {actions.map((action) => (
          <ButtonLink key={action.label} href={action.href} variant={action.variant}>
            {action.label}
          </ButtonLink>
        ))}
      </div>
    </PageHero>
  )
}
