import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import { homeData } from '../data/home.data'

export default function HomeDeveloperActivitySection() {
  const { id, eyebrow, heading, description, cards, note } =
    homeData.activity

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <SmartLink
              key={c.name}
              href={c.href}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-400/40"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{c.name}</h3>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] text-emerald-300">
                  {c.badge}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{c.text}</p>
              <span className="mt-auto pt-6 text-sm font-medium text-indigo-400 group-hover:text-indigo-300">
                {c.cta}
              </span>
            </SmartLink>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/35">{note}</p>


       
      </div>
    </section>
  )
}