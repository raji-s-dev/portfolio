import SmartLink from './SmartLink'

interface NavTarget {
  label: string
  href: string
}

interface PageNavProps {
  prev?: NavTarget
  next?: NavTarget
}

export default function PageNav({ prev, next }: PageNavProps) {
  return (
    <nav aria-label="Page navigation" className="px-6 py-10">
      <div className="mx-auto flex max-w-6xl items-stretch justify-between gap-4">
        {prev ? (
          <SmartLink
            href={prev.href}
            className="group flex-1 rounded-2xl border border-white/10 p-5 transition hover:border-indigo-400/40"
          >
            <span className="text-xs uppercase tracking-widest text-white/40">← Previous</span>
            <span className="mt-1 block font-medium text-white group-hover:text-indigo-300">
              {prev.label}
            </span>
          </SmartLink>
        ) : (
          <span className="flex-1" />
        )}

        {next ? (
          <SmartLink
            href={next.href}
            className="group flex-1 rounded-2xl border border-white/10 p-5 text-right transition hover:border-indigo-400/40"
          >
            <span className="text-xs uppercase tracking-widest text-white/40">Next →</span>
            <span className="mt-1 block font-medium text-white group-hover:text-indigo-300">
              {next.label}
            </span>
          </SmartLink>
        ) : (
          <span className="flex-1" />
        )}
      </div>
    </nav>
  )
}