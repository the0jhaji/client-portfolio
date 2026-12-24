import { useEffect, useRef, useState, type FormEvent } from 'react'
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '../constants'

const COPY_FEEDBACK_MS = 1800
const FORM_FEEDBACK_MS = 4000
const FORM_SUCCESS_MESSAGE = 'Message sent — thank you for reaching out!'

const FIELD_CLASS =
  'hover-field neo-inset w-full rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 px-gutter-md py-gutter-sm font-body text-base leading-6 text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary'

const [EMAIL_LOCAL_PART, EMAIL_DOMAIN] = EMAIL.split('@')

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')
  const copyTimerRef = useRef<number | undefined>(undefined)
  const statusTimerRef = useRef<number | undefined>(undefined)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    return () => {
      window.clearTimeout(copyTimerRef.current)
      window.clearTimeout(statusTimerRef.current)
    }
  }, [])

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(EMAIL).catch(() => {})
    }
    setCopied(true)
    window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    formRef.current?.reset()
    setStatus(FORM_SUCCESS_MESSAGE)
    window.clearTimeout(statusTimerRef.current)
    statusTimerRef.current = window.setTimeout(() => setStatus(''), FORM_FEEDBACK_MS)
  }

  return (
    <section
      id="contact"
      className="border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface dark:bg-dark-surface"
    >
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-xl sm:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                GET IN TOUCH
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Let&#39;s build something reliable.
              </h2>
            </div>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Open to AI/ML Engineering, Python Development, and Backend internship opportunities.
              Send a message or reach out directly.
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <button
                id="copy-email-footer"
                type="button"
                onClick={handleCopyEmail}
                className="group hover-lift-sm neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-md px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm text-left hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="neo-inset w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center shrink-0 text-light-primary dark:text-dark-primary">
                    <span className="material-symbols-outlined text-title-md icon-pop" aria-hidden="true">
                      mail
                    </span>
                  </span>
                  <span className="font-mono text-mono-sm leading-5 text-light-on-surface dark:text-dark-on-surface text-left [overflow-wrap:anywhere]">
                    {EMAIL_LOCAL_PART}@<wbr />
                    {EMAIL_DOMAIN}
                  </span>
                </div>
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary shrink-0">
                  {copied ? 'Email copied' : 'Copy'}
                </span>
              </button>

              <a
                href={PHONE_HREF}
                className="group hover-lift-sm neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-md px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="neo-inset w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center shrink-0 text-light-secondary dark:text-dark-secondary">
                    <span className="material-symbols-outlined text-title-md icon-pop" aria-hidden="true">
                      call
                    </span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {PHONE_DISPLAY}
                  </span>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                  Kolkata, IN
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Glass-Neomorphic Contact Dialog */}
          <div className="lg:col-span-7">
            <div
              role="region"
              aria-labelledby="contact-dialog-title"
              className="neo-card glass-surface bg-light-surface-container-low/85 dark:bg-dark-surface-container-low/85 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg overflow-hidden"
            >
              {/* Dialog Header Bar */}
              <div className="flex flex-col items-start gap-gutter-xs sm:flex-row sm:items-center sm:justify-between sm:gap-gutter-sm px-gutter-md sm:px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface-container/60 dark:bg-dark-surface-container/60">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-light-primary dark:bg-dark-primary"
                    aria-hidden="true"
                  ></span>
                  <h3
                    id="contact-dialog-title"
                    className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Contact Dialog
                  </h3>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Usually replies within 24h
                </span>
              </div>

              {/* Dialog Form Body */}
              <form
                ref={formRef}
                id="contact-dialog-form"
                onSubmit={handleSubmit}
                className="p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      Your name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Alex Rivera"
                      className={FIELD_CLASS}
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      Email address
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="alex@company.com"
                      className={FIELD_CLASS}
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    Subject
                  </span>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="AI/ML or Backend Internship Inquiry"
                    className={FIELD_CLASS}
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share details about the role, project, or collaboration..."
                    className={`${FIELD_CLASS} resize-none`}
                  ></textarea>
                </label>

                <div className="flex flex-col-reverse gap-gutter-sm pt-gutter-xs sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <span
                    id="contact-dialog-status"
                    className="font-mono text-mono-sm text-light-primary dark:text-dark-primary"
                    aria-live="polite"
                  >
                    {status}
                  </span>
                  <button
                    type="submit"
                    className="group hover-lift-sm neo-card inline-flex w-full sm:w-auto items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded border border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary/80 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  >
                    <span className="material-symbols-outlined text-title-md icon-nudge-right" aria-hidden="true">
                      send
                    </span>
                    <span className="font-label text-label-lg">Send message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
