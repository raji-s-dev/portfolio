import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import ButtonLink from '../../../components/ui/ButtonLink'
import { homeData } from '../data/home.data'

export default function HomeEngineeringCapabilitiesSection() {
  const { id, eyebrow, heading, description, groups, cta } = homeData.capabilities

  return (
    <section id={id} className="border-b border-white/10 bg-white/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <SmartLink
              key={g.area}
              href={cta.href}
              className="group rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition hover:border-indigo-400/40"
            >
              <span className="text-2xl text-indigo-400">{g.icon}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{g.area}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.scope.map((s) => (
                  <li
                    key={s}
                    className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-white/70"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-block text-xs text-white/40 transition group-hover:text-indigo-300">
                See more →
              </span>
            </SmartLink>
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