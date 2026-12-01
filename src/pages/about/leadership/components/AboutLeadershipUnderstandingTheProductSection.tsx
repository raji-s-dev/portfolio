import SectionHeading from '../../../../components/ui/SectionHeading'
import { aboutData } from '../../data/about.data'

export default function AboutLeadershipUnderstandingTheProductSection() {
  const { id, eyebrow, heading, platform, modules } = aboutData.leadership.product

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} />

        <div className="mt-14 flex flex-col items-center">
          <div className="w-full max-w-md rounded-2xl border border-indigo-400/40 bg-indigo-500/10 p-6 text-center">
            <h3 className="text-lg font-semibold text-white">{platform.name}</h3>
            <p className="mt-1 text-sm text-indigo-200">{platform.caption}</p>
          </div>

          <div aria-hidden className="h-8 w-px bg-indigo-400/40" />

          <div className="relative grid w-full gap-4 border-t border-indigo-400/40 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((m) => (
              <div
                key={m.name}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center"
              >
                <span
                  aria-hidden
                  className="absolute -top-8 left-1/2 hidden h-8 w-px bg-indigo-400/40 lg:block"
                />
                <h4 className="font-semibold text-white">{m.name}</h4>
                <p className="mt-1 text-sm text-white/55">{m.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}