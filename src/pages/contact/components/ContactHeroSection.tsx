import ButtonLink from '../../../components/ui/ButtonLink'
import PageHero from '../../../components/ui/PageHero'
import { contactData } from '../data/contact.data'
import { CheckIcon, CopyIcon, MailIcon } from './ContactIcons'
import { useCopyToClipboard } from './useCopyToClipboard'

export default function ContactHeroSection() {
  const { id, eyebrow, status, heading, paragraphs, primaryEmailLabel, copyEmailLabel, asideFacts } =
    contactData.hero
  const { copiedKey, copy } = useCopyToClipboard()
  const isEmailCopied = copiedKey === contactData.email

  return (
    <PageHero
      id={id}
      eyebrow={eyebrow}
      title={heading}
      paragraphs={paragraphs}
      aside={
        <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {status}
          </div>

          <dl className="mt-6 space-y-4">
            {asideFacts.map((fact, idx) => (
              <div key={fact.label} className={idx > 0 ? 'border-t border-white/10 pt-4' : ''}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-400">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 break-all text-sm font-medium text-white/90">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      }
    >
      <div className="mt-9 flex flex-wrap items-center gap-3">
        <ButtonLink href={`mailto:${contactData.email}`} variant="primary">
          <MailIcon className="mr-2 h-4 w-4" />
          {primaryEmailLabel}
        </ButtonLink>

        <button
          type="button"
          onClick={() => void copy(contactData.email, contactData.email)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-white/80 transition hover:border-white/35 hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          {isEmailCopied ? (
            <>
              <CheckIcon className="h-4 w-4 text-emerald-400" />
              <span className="text-emerald-300">Copied Email</span>
            </>
          ) : (
            <>
              <CopyIcon className="h-4 w-4 text-white/60" />
              <span>{copyEmailLabel}</span>
            </>
          )}
        </button>
      </div>
    </PageHero>
  )
}
