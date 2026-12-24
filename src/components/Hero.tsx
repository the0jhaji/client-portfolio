import heroPortrait from '../assets/hero-portrait.png'
import { GITHUB_URL, LINKEDIN_URL } from '../constants'

const SECONDARY_BUTTON_CLASS =
  'group hover-lift-sm neo-card glass-surface inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 text-light-on-surface dark:text-dark-on-surface rounded border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2'

const METRIC_CARD_CLASS =
  'group hover-lift neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-md px-gutter-md py-gutter-md flex items-center gap-gutter-md'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface dark:bg-dark-surface">
      {/* Soft ambient botanical glow for glassmorphism depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 sm:-top-24 sm:-right-24 sm:w-96 sm:h-96 rounded-full bg-light-primary/10 dark:bg-dark-primary/10 blur-3xl"
      ></div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-16 w-56 h-56 sm:-left-24 sm:w-80 sm:h-80 rounded-full bg-light-secondary/10 dark:bg-dark-secondary/10 blur-3xl"
      ></div>

      <div className="relative max-w-6xl 2xl:max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-xl sm:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-stretch">
          {/* Identity & Narrative (Glassmorphic Hero Card) */}
          <div className="lg:col-span-7 h-full glass-surface neo-card bg-light-surface-container-low/75 dark:bg-dark-surface-container-low/75 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    terminal
                  </span>
                  <span className="font-label text-label-sm">AI/ML Engineer · Python Developer</span>
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Kolkata, India · B.Tech AI &amp; ML &#39;27
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Sushant Kumar Gupta
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                Building supervised machine learning pipelines in Python and backend-first workflow
                engines in TypeScript. Former ERP Intern at Damodar Valley Corporation with 300+
                algorithmic problems solved.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <a
                  href="#projects"
                  className="group hover-lift-sm neo-card inline-flex w-full sm:w-auto items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded border border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary/80 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2"
                >
                  <span className="font-label text-label-lg">Inspect projects</span>
                  <span className="material-symbols-outlined text-title-md icon-nudge-down" aria-hidden="true">
                    arrow_downward
                  </span>
                </a>

                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={SECONDARY_BUTTON_CLASS}>
                  <span className="material-symbols-outlined text-title-md icon-pop" aria-hidden="true">
                    code
                  </span>
                  <span className="font-label text-label-lg">GitHub</span>
                </a>

                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={SECONDARY_BUTTON_CLASS}>
                  <span className="material-symbols-outlined text-title-md icon-pop" aria-hidden="true">
                    person
                  </span>
                  <span className="font-label text-label-lg">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Core Focus & Highlights (Fills Hero Vertical Balance) */}
            <div className="neo-inset rounded-md bg-light-surface-container/75 dark:bg-dark-surface-container/75 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 p-gutter-md flex flex-col gap-gutter-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                    ML &amp; DATA PIPELINES
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Scikit-Learn, Logistic Regression, SVM, Pandas, NumPy &amp; Matplotlib.
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                    BACKEND &amp; WORKFLOWS
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Node.js, TypeScript, Express.js, PostgreSQL, Prisma ORM &amp; Redis.
                  </p>
                </div>
              </div>
              <div className="border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-xs font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span>ERP Intern · Damodar Valley Corp</span>
                <span>2nd Runner-up · Techathon</span>
              </div>
            </div>
          </div>

          {/* Portrait & Proof Metrics Bento */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <figure className="group hover-lift neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg p-gutter-sm overflow-hidden">
              <img
                src={heroPortrait}
                alt="Portrait of Sushant Kumar Gupta, AI/ML Engineer and Python Developer"
                className="zoom-media w-full h-80 sm:h-96 object-cover object-center rounded-md"
              />
            </figure>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <article className={METRIC_CARD_CLASS}>
                <div className="neo-inset w-11 h-11 rounded-md bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center shrink-0 text-light-primary dark:text-dark-primary">
                  <span className="material-symbols-outlined text-title-lg icon-pop" aria-hidden="true">
                    analytics
                  </span>
                </div>
                <div className="min-w-0 flex flex-col">
                  <span className="font-mono text-mono-lg leading-tight text-light-primary dark:text-dark-primary tabular-nums">
                    92.0%
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    ML Model Accuracy
                  </span>
                  <span className="font-body text-label-sm font-normal text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    90.4% F1 · 13.7k+ rows
                  </span>
                </div>
              </article>

              <article className={METRIC_CARD_CLASS}>
                <div className="neo-inset w-11 h-11 rounded-md bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center shrink-0 text-light-secondary dark:text-dark-secondary">
                  <span className="material-symbols-outlined text-title-lg icon-pop" aria-hidden="true">
                    code_blocks
                  </span>
                </div>
                <div className="min-w-0 flex flex-col">
                  <span className="font-mono text-mono-lg leading-tight text-light-secondary dark:text-dark-secondary tabular-nums">
                    300+
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    DSA Problems Solved
                  </span>
                  <span className="font-body text-label-sm font-normal text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    LeetCode &amp; Codeforces
                  </span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
