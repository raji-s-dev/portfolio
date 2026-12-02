import ButtonLink from '../../../components/ui/ButtonLink'
import { contactData } from '../data/contact.data'

export default function ContactClosingSection() {
  const { id, heading, description, actions } = contactData.closing

  return (
    <section id={id} className="px-6 py-20 md:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{heading}</h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/60">{description}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {actions.map((action) => (
            <ButtonLink key={action.label} href={action.href} variant={action.variant}>
              {action.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  )
}
