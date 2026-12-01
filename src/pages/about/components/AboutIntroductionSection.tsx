import PageHero from '../../../components/ui/PageHero'
import { aboutData } from '../data/about.data'

export default function AboutIntroductionSection() {
  const { id, eyebrow, greeting, subheading, paragraphs, facts } = aboutData.me.intro

  return (
    <PageHero
      id={id}
      eyebrow={eyebrow}
      title={greeting}
      subtitle={subheading}
      paragraphs={paragraphs}
      aside={
        <aside className="mx-auto w-full max-w-sm rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-violet-600 text-2xl font-bold text-white">
            RS
          </div>
          <dl className="mt-6 space-y-4">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-white/10 pt-4">
                <dt className="text-xs uppercase tracking-widest text-indigo-400">{f.label}</dt>
                <dd className="mt-1 text-sm text-white/80">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      }
    />
  )
}