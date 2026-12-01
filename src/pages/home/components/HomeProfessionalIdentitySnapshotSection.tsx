import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import { homeData } from '../data/home.data'

const chipClass =
  'rounded-full border border-white/10 px-3 py-1 text-xs text-white/70'

export default function HomeProfessionalIdentitySnapshotSection() {
  const { id, eyebrow, heading, blocks, chips } = homeData.identity

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {blocks.map((b) => (
            <div key={b.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <dt className="text-xs uppercase tracking-widest text-indigo-400">{b.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/80">{b.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {chips.map((chip) =>
            chip.href ? (
              <SmartLink
                key={chip.label}
                href={chip.href}
                className={`${chipClass} transition hover:border-indigo-400/60 hover:text-white`}
              >
                {chip.label}
              </SmartLink>
            ) : (
              <span key={chip.label} className={chipClass}>
                {chip.label}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  )
}