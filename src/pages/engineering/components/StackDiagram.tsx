import { engineeringData } from '../data/engineering.data'
import { ACCENTS } from './accents'

export default function StackDiagram() {
  const { layers } = engineeringData.hero

  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md">
      <div className="absolute bottom-6 left-[27px] top-6 w-px bg-linear-to-b from-indigo-400/60 via-fuchsia-400/40 to-amber-400/60" />

      <ul className="relative space-y-3">
        {layers.map((layer, i) => {
          const a = ACCENTS[layer.accent]
          return (
            <li
              key={layer.label}
              style={{ marginLeft: `${(i % 2) * 22}px` }}
              className={`flex items-center gap-4 rounded-2xl border bg-[#0d0d18]/80 p-4 backdrop-blur transition duration-300 hover:translate-x-2 ${a.border}`}
            >
              <span className="relative flex h-3 w-3 shrink-0">
                <span
                  style={{ animationDelay: `${i * 300}ms` }}
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${a.dot}`}
                />
                <span className={`relative inline-flex h-3 w-3 rounded-full ${a.dot}`} />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{layer.label}</p>
                <p className="font-mono text-xs text-white/50">{layer.caption}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}