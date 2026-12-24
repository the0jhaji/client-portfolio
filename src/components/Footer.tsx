import { RESUME_URL } from '../constants'

export function Footer() {
  return (
    <footer className="bg-light-surface-container-low dark:bg-dark-surface-container-low">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Sushant Kumar Gupta · AI/ML &amp; Python Developer
        </span>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
        >
          Open Resume PDF
        </a>
      </div>
    </footer>
  )
}
