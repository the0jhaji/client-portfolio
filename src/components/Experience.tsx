const WORK_TECH = ['Python', 'Pandas', 'Scikit-learn', 'SVM & Logistic Regression']

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface dark:bg-dark-surface"
    >
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-xl sm:py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
            BACKGROUND &amp; CREDENTIALS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Experience &amp; Education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Work Experience */}
          <article className="lg:col-span-7 hover-lift neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex flex-wrap items-start justify-between gap-gutter-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                    WORK EXPERIENCE
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    ERP Intern
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Damodar Valley Corporation — Kolkata
                  </p>
                </div>
                <span className="neo-inset px-gutter-sm py-gutter-xs rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  May 2026 – June 2026
                </span>
              </header>

              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-md">
                <li>
                  Developed a Python-based machine learning workflow to classify project delay risks
                  using historical ERP project data, Pandas, and Scikit-learn.
                </li>
                <li>
                  Performed data preprocessing, feature engineering, and model evaluation using
                  Logistic Regression and Support Vector Machine (SVM), analyzing model performance
                  on the evaluation dataset.
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
              {WORK_TECH.map((tech) => (
                <span
                  key={tech}
                  className="hover-tag neo-inset px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>

          {/* Education, Awards & Certifications */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <article className="hover-lift neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  EDUCATION
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  2023 – 2027
                </span>
              </div>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                B.Tech in Artificial Intelligence &amp; Machine Learning
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Netaji Subhash Engineering College
              </p>
              <p className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums pt-gutter-xs">
                CGPA: 7.0 / 10
              </p>
            </article>

            <article className="hover-lift neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                AWARDS &amp; CERTIFICATIONS
              </span>
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-md text-light-secondary dark:text-dark-secondary"
                    aria-hidden="true"
                  >
                    emoji_events
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      2nd Runner-up — Techathon
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Netaji Subhash Engineering College
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Build with AI — Google x GeeksforGeeks
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Issued May 2026
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
