import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import ButtonLink from '../../../components/ui/ButtonLink'
import { homeData } from '../data/home.data'

export default function HomeContactOpportunitiesSection() {
  const { id, eyebrow, heading, description, actions, details } = homeData.contact

  return (
    <section id={id} className="relative isolate overflow-hidden px-6 py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-10 flex flex-wrap gap-3">
          {actions.map((a) => (
            <ButtonLink key={a.label} href={a.href} variant={a.variant}>
              {a.label}
            </ButtonLink>
          ))}
        </div>

        <dl className="mt-14 grid gap-4 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <dt className="text-xs uppercase tracking-widest text-indigo-400">{d.label}</dt>
              <dd className="mt-2 break-all text-sm text-white/80">
                {d.href ? (
                  <SmartLink href={d.href} className="transition hover:text-indigo-300">
                    {d.value}
                  </SmartLink>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}