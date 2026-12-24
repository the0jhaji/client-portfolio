import { RESUME_URL } from '../constants'

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

type HeaderProps = {
  isDark: boolean
  onToggleTheme: () => void
}

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 glass-surface bg-light-surface/75 dark:bg-dark-surface/75 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded min-w-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 shrink-0 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-mono-sm">
            SK
          </span>
          <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
            Sushant <span className="hidden sm:inline">Kumar </span>Gupta
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            id="theme-toggle"
            type="button"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
            className="neo-card glass-surface inline-flex items-center justify-center w-9 h-9 bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 text-light-on-surface dark:text-dark-on-surface rounded border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-card shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded border border-light-primary dark:border-dark-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              description
            </span>
            <span className="font-label text-label-lg">Resume</span>
          </a>
        </div>
      </div>
    </header>
  )
}
