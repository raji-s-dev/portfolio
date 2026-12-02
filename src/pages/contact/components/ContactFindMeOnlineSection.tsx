import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import { contactData } from '../data/contact.data'
import { ArrowUpRightIcon, SocialIcon } from './ContactIcons'

export default function ContactFindMeOnlineSection() {
  const { id, eyebrow, heading, description, links } = contactData.online

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {links.map((item) => (
            <SmartLink
              key={item.id}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/85 transition group-hover:border-indigo-400/30 group-hover:bg-indigo-500/15 group-hover:text-indigo-300">
                    <SocialIcon kind={item.id} className="h-5 w-5" />
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-white/70 transition group-hover:border-indigo-400/30 group-hover:text-indigo-300">
                    {item.ctaLabel}
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-tight text-white">{item.name}</h3>
                <p className="mt-1.5 text-sm text-white/60">{item.description}</p>
              </div>

              <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-white/45 transition group-hover:text-indigo-300/80">
                {item.handle}
              </p>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  )
}
