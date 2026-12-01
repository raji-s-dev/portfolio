import type { PageMeta } from '../../types/section'

interface PageHeaderProps {
  meta: PageMeta
}

export default function PageHeader({ meta }: PageHeaderProps) {
  return (
    <header className="border-b border-white/10 px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs text-indigo-400">{meta.path}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">{meta.title}</h1>
        <p className="mt-3 text-white/50">{meta.description}</p>
      </div>
    </header>
  )
}
