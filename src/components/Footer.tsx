import { RESUME_URL } from '../constants'

export function Footer() {
  return (
    <footer className="bg-light-surface-container-low dark:bg-dark-surface-container-low">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
        <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Sushant Kumar Gupta · AI/ML &amp; Python Developer
        </span>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group link-underline inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary dark:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded"
        >
          <span>Open Resume PDF</span>
          <span className="material-symbols-outlined text-label-lg icon-nudge-ur" aria-hidden="true">
            open_in_new
          </span>
        </a>
      </div>
    </footer>
  )
}
