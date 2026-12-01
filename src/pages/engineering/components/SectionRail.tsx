import { useEffect, useState } from 'react'
import { engineeringData } from '../data/engineering.data'

const items = engineeringData.rail

export default function SectionRail() {
  const [active, setActive] = useState(items[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    items.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ul className="flex flex-col items-end gap-3">
        {items.map((item) => {
          const isActive = active === item.id
          return (
            <li key={item.id}>
              <a href={`#${item.id}`} className="group flex items-center gap-3">
                <span
                  className={`text-xs transition ${
                    isActive ? 'text-white opacity-100' : 'text-white/60 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    isActive ? 'h-2.5 w-6 bg-indigo-400' : 'h-2.5 w-2.5 bg-white/25 group-hover:bg-white/60'
                  }`}
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}