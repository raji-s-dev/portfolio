import { useState, type FormEvent } from 'react'
import SectionHeading from '../../../components/ui/SectionHeading'
import { contactData } from '../data/contact.data'
import { AlertCircleIcon, ArrowUpRightIcon, CheckIcon, SendIcon } from './ContactIcons'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'submitted' }
  | { status: 'unconfigured'; mailtoHref: string }
  | { status: 'error'; message: string; mailtoHref: string }

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.'
  }

  return errors
}

function buildMailtoHref(values: FormValues): string {
  const subject = encodeURIComponent(values.subject.trim() || 'Portfolio Inquiry')
  const body = encodeURIComponent(
    `Hi Raji,\n\n${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`,
  )
  return `mailto:${contactData.email}?subject=${subject}&body=${body}`
}

export default function ContactContactFormSection() {
  const { id, eyebrow, heading, description, quickTopics, fields, submitLabel, submittingLabel } =
    contactData.form

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' })

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' })
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const endpoint = contactData.formEndpoint.trim()
    const mailtoHref = buildMailtoHref(values)

    if (!endpoint) {
      setSubmitState({ status: 'unconfigured', mailtoHref })
      return
    }

    setSubmitState({ status: 'submitting' })
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setValues(INITIAL_VALUES)
      setErrors({})
      setSubmitState({ status: 'submitted' })
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Could not deliver the message right now. You can send it directly via email instead.',
        mailtoHref,
      })
    }
  }

  const inputBase =
    'mt-2 w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 transition focus:outline-none focus:ring-2'
  const inputNormal = 'border-white/10 focus:border-indigo-400/70 focus:ring-indigo-500/20'
  const inputError = 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-500/20'

  return (
    <section id={id} className="border-b border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading eyebrow={eyebrow} title={heading} description={description} />

          <div className="mt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Quick Subject
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {quickTopics.map((topic) => {
                const isSelected = values.subject === topic.value
                return (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => handleChange('subject', topic.value)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      isSelected
                        ? 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200'
                        : 'border-white/10 bg-white/[0.02] text-white/65 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {topic.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-white/80">
                {fields.name.label}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder={fields.name.placeholder}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-white/80">
                {fields.email.label}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder={fields.email.placeholder}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="contact-subject" className="block text-xs font-medium text-white/80">
              {fields.subject.label}
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder={fields.subject.placeholder}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              className={`${inputBase} ${errors.subject ? inputError : inputNormal}`}
            />
            {errors.subject && (
              <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-300">
                {errors.subject}
              </p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="block text-xs font-medium text-white/80">
              {fields.message.label}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder={fields.message.placeholder}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`${inputBase} resize-y ${errors.message ? inputError : inputNormal}`}
            />
            {errors.message && (
              <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                {errors.message}
              </p>
            )}
          </div>

          {submitState.status === 'submitted' && (
            <div
              role="status"
              className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"
            >
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <p>Message sent successfully. Thanks for reaching out — I will get back to you soon.</p>
            </div>
          )}

          {submitState.status === 'unconfigured' && (
            <div
              role="status"
              className="mt-5 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100"
            >
              <div className="flex items-start gap-3">
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div>
                  <p className="font-medium text-amber-200">
                    Form backend is not connected yet.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-100/80">
                    To make sure your message isn&apos;t lost, you can send it right now using your
                    default email app with everything pre-filled.
                  </p>
                  <a
                    href={submitState.mailtoHref}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/15 px-4 py-1.5 text-xs font-medium text-amber-100 transition hover:bg-amber-400/25"
                  >
                    Open in Email Client
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {submitState.status === 'error' && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100"
            >
              <div className="flex items-start gap-3">
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                <div>
                  <p>{submitState.message}</p>
                  <a
                    href={submitState.mailtoHref}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-rose-300/35 bg-rose-400/15 px-4 py-1.5 text-xs font-medium text-rose-100 transition hover:bg-rose-400/25"
                  >
                    Send via Email Client
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-white/45">
              Direct email:{' '}
              <a
                href={`mailto:${contactData.email}`}
                className="text-white/75 underline decoration-white/25 underline-offset-4 transition hover:text-indigo-300"
              >
                {contactData.email}
              </a>
            </p>

            <button
              type="submit"
              disabled={submitState.status === 'submitting'}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-indigo-500 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <SendIcon className="h-4 w-4" />
              {submitState.status === 'submitting' ? submittingLabel : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
