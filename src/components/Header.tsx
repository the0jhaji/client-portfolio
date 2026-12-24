import { useEffect, useState } from 'react'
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
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="sticky top-0 z-30 glass-surface bg-light-surface/75 dark:bg-dark-surface/75 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
      <div className="site-header-inner max-w-6xl 2xl:max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-xs sm:gap-gutter-md">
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
              className="link-underline font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          <button
            id="theme-toggle"
            type="button"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
            className="tap-icon group hover-lift-sm neo-card glass-surface inline-flex items-center justify-center w-10 h-10 md:w-9 md:h-9 bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 text-light-on-surface dark:text-dark-on-surface rounded border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md icon-spin">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume PDF"
            className="group hover-lift-sm neo-card shrink-0 inline-flex items-center justify-center w-10 h-10 sm:w-auto sm:h-auto gap-gutter-xs sm:gap-gutter-sm px-0 sm:px-gutter-md py-gutter-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded border border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary/80 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-title-md icon-tilt" aria-hidden="true">
              description
            </span>
            <span className="hidden sm:inline font-label text-label-lg">Resume</span>
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="tap-icon group hover-lift-sm neo-card glass-surface md:hidden inline-flex items-center justify-center w-10 h-10 bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 text-light-on-surface dark:text-dark-on-surface rounded border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden absolute left-0 right-0 top-full neo-card glass-surface bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 px-gutter-md sm:px-page-margin py-gutter-xs"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-center justify-between gap-gutter-sm py-gutter-sm border-b last:border-b-0 border-light-outline-variant/40 dark:border-dark-outline-variant/40 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <span>{link.label}</span>
              <span className="material-symbols-outlined text-title-md icon-nudge-right" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
