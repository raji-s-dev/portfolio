import SectionHeading from '../../../components/ui/SectionHeading'
import SmartLink from '../../../components/ui/SmartLink'
import { contactData } from '../data/contact.data'
import { ArrowUpRightIcon, ChannelIcon, CheckIcon, CopyIcon } from './ContactIcons'
import { useCopyToClipboard } from './useCopyToClipboard'

export default function ContactContactDetailsSection() {
  const { id, eyebrow, heading, description, items } = contactData.details
  const { copiedKey, copy } = useCopyToClipboard()

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const isCopied = copiedKey === item.id
            const spanClass = item.featured ? 'md:col-span-2' : ''
            const cardAccent = item.featured
              ? 'border-indigo-400/35 bg-linear-to-br from-indigo-500/[0.12] via-white/[0.03] to-transparent'
              : 'border-white/10 bg-white/[0.03]'

            return (
              <div
                key={item.id}
                className={`group flex flex-col justify-between rounded-2xl border p-6 transition hover:border-white/25 ${spanClass} ${cardAccent}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                          item.featured
                            ? 'border-indigo-400/30 bg-indigo-500/15 text-indigo-300'
                            : 'border-white/10 bg-white/[0.04] text-white/75'
                        }`}
                      >
                        <ChannelIcon kind={item.id} className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
                        {item.label}
                      </span>
                    </div>

                    {item.featured && (
                      <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                        Preferred
                      </span>
                    )}
                  </div>

                  <div className="mt-5">
                    {item.href ? (
                      <SmartLink
                        href={item.href}
                        className={`inline-flex items-center gap-1.5 break-all font-semibold tracking-tight text-white transition hover:text-indigo-300 ${
                          item.featured ? 'text-xl sm:text-2xl' : 'text-lg'
                        }`}
                      >
                        <span>{item.value}</span>
                        <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300" />
                      </SmartLink>
                    ) : (
                      <p className="text-lg font-semibold tracking-tight text-white">{item.value}</p>
                    )}
                    <p className="mt-2 text-sm text-white/55">{item.helper}</p>
                  </div>
                </div>

                {item.copyValue && (
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => void copy(item.copyValue!, item.id)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/75 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      {isCopied ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3.5 w-3.5 text-white/50" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
