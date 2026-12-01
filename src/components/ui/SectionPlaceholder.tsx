import type { SectionData } from '../../types/section'

interface SectionPlaceholderProps {
  data: SectionData
}

export default function SectionPlaceholder({ data }: SectionPlaceholderProps) {
  return (
    <section id={data.id} className="border-b border-white/10 px-6 py-10">
      <div className="mx-auto max-w-5xl rounded-xl border border-dashed border-white/20 p-6">
        <p className="text-xs uppercase tracking-widest text-indigo-400">
          Section / {data.id}
        </p>
        <h2 className="mt-2 text-xl font-semibold text-white">{data.title}</h2>
        <p className="mt-2 text-sm text-white/50">{data.description}</p>
      </div>
    </section>
  )
}
