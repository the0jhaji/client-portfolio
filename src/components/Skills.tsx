const SKILL_GROUPS = [
  {
    title: 'Languages & Core CS',
    description:
      'Python, JavaScript, TypeScript, C++, C · OOP, DBMS, Operating Systems, Computer Networks',
  },
  {
    title: 'Machine Learning & Data',
    description:
      'Scikit-Learn, Logistic Regression, Support Vector Machine (SVM), Pandas, NumPy, Matplotlib',
  },
  {
    title: 'Backend APIs & Data Stores',
    description: 'Node.js, Express.js, REST APIs, PostgreSQL, Prisma ORM, Redis, BullMQ',
  },
  {
    title: 'Frontend & Developer Tools',
    description: 'React.js, Next.js, HTML5, CSS3 · Git, GitHub, VS Code, Figma',
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-xl sm:py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
            CAPABILITIES
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="hover-lift neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {group.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {group.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
