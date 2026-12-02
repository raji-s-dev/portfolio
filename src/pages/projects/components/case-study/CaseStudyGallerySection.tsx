import { useState } from 'react'
import SectionHeading from '../../../../components/ui/SectionHeading'
import type { ProjectCaseStudyData } from '../../types/project.types'
import { PROJECT_ACCENTS } from '../projectAccents'
import ProjectVisualPreview from '../ProjectVisualPreview'
import { CheckIcon } from '../ProjectIcons'

interface CaseStudyGallerySectionProps {
  data: ProjectCaseStudyData
}

export default function CaseStudyGallerySection({ data }: CaseStudyGallerySectionProps) {
  const { gallery, accent: accentKey, visualKind, name } = data
  const accent = PROJECT_ACCENTS[accentKey]
  const [activeIndex, setActiveIndex] = useState(0)

  const activeScreen = gallery.screens[activeIndex] ?? gallery.screens[0]

  return (
    <section
      id={gallery.id}
      className="scroll-mt-20 border-b border-white/10 bg-white/[0.015] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="02 · Gallery & Interfaces"
          title={gallery.heading}
          description={gallery.description}
        />

        {/* Screen selector tabs */}
        <div
          role="tablist"
          aria-label={`${name} interface views`}
          className="mt-10 flex flex-wrap gap-2"
        >
          {gallery.screens.map((screen, index) => {
            const isSelected = index === activeIndex
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 ${accent.ring} ${
                  isSelected
                    ? accent.badge
                    : 'border-white/10 bg-white/[0.02] text-white/65 hover:border-white/25 hover:text-white'
                }`}
              >
                0{index + 1} · {screen.label}
              </button>
            )
          })}
        </div>

        {/* Active screen display */}
        {activeScreen && (
          <div className="mt-6 grid gap-6 rounded-3xl border border-white/10 bg-[#0b0b12] p-5 sm:p-7 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              {activeScreen.imageSrc ? (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white p-3">
                  <img
                    src={activeScreen.imageSrc}
                    alt={activeScreen.imageAlt ?? activeScreen.title}
                    className="h-auto w-full rounded-xl object-contain"
                  />
                </div>
              ) : (
                <ProjectVisualPreview
                  kind={visualKind}
                  titleLabel={`${data.shortName} · ${activeScreen.label}`}
                />
              )}
            </div>

            <div className="flex flex-col justify-between space-y-5">
              <div>
                <p className={`font-mono text-xs uppercase tracking-[0.2em] ${accent.text}`}>
                  View 0{activeIndex + 1} / 0{gallery.screens.length}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  {activeScreen.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {activeScreen.caption}
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-white/10 pt-5">
                {activeScreen.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/75">
                    <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-white/50">
                {gallery.note}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
