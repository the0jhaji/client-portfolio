import { useState, type ReactNode } from 'react'

type ProjectCategory = 'ml' | 'backend'
type ProjectFilter = 'all' | ProjectCategory

type Project = {
  id: string
  drawerId: string
  category: ProjectCategory
  eyebrow: string
  title: string
  badge: ReactNode
  description: string
  stack: string[]
  drawerTitle: string
  drawerMeta: string
  drawerMetaClassName: string
  drawerItems: ReactNode[]
  demoUrl?: string
  githubUrl: string
}

const PROJECTS: Project[] = [
  {
    id: 'daytona',
    drawerId: 'drawer-daytona',
    category: 'backend',
    eyebrow: 'AI AGENT INFRASTRUCTURE',
    title: 'Daytona',
    badge: (
      <span className="shrink-0 px-gutter-sm py-gutter-xs rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-mono-sm tabular-nums">
        90ms Sandboxes
      </span>
    ),
    description:
      'Secure, elastic infrastructure runtime for running AI-generated code and agent workflows in isolated, persistent sandboxes.',
    stack: ['Python', 'TypeScript', 'JavaScript', 'OCI / Docker', 'SDKs & CLI'],
    drawerTitle: 'Platform Capabilities',
    drawerMeta: 'Sandboxes · Snapshots',
    drawerMetaClassName: 'font-mono text-mono-sm text-light-primary dark:text-dark-primary',
    drawerItems: [
      'Spins up isolated, full composable sandboxes in under 90ms with a dedicated kernel, filesystem, network stack, vCPU, RAM, and disk.',
      'Built on OCI/Docker compatibility, massive parallelization, and unlimited persistence for agent workflows.',
      'Managed programmatically through the Daytona SDKs, API, and CLI, with stateful environment snapshots that persist across sessions.',
    ],
    demoUrl: 'https://daytona.io/',
    githubUrl: 'https://github.com/sushantkumargupta104-prog/daytona',
  },
  {
    id: 'niyama-workflow-engine',
    drawerId: 'drawer-niyama',
    category: 'backend',
    eyebrow: 'BACKEND WORKFLOW ENGINE',
    title: 'Niyama — Rule & Approval Engine',
    badge: (
      <span className="shrink-0 px-gutter-sm py-gutter-xs rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 font-mono text-mono-sm text-light-primary dark:text-dark-primary">
        Event-Driven
      </span>
    ),
    description:
      'Backend-first rule and approval workflow engine that evaluates configurable business rules and automates approvals without redeploying code.',
    stack: ['Node.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ'],
    drawerTitle: 'System Architecture',
    drawerMeta: 'Prisma · BullMQ',
    drawerMetaClassName: 'font-mono text-mono-sm text-light-primary dark:text-dark-primary',
    drawerItems: [
      'Designed event-driven workflows with conditional rule evaluation and automated routing via PostgreSQL and Prisma ORM.',
      'Decoupled audit logging and background jobs using BullMQ and Redis to preserve low API response latency.',
      'Supports hot-swappable rule definitions with zero application redeployment.',
    ],
    githubUrl: 'https://github.com/sushantkumargupta104-prog/niyama',
  },
  {
    id: 'devpath',
    drawerId: 'drawer-devpath',
    category: 'backend',
    eyebrow: 'GRAPH CAREER EXPLORER',
    title: 'DevPath — Graph Career Explorer',
    badge: (
      <span className="shrink-0 px-gutter-sm py-gutter-xs rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 font-mono text-mono-sm text-light-primary dark:text-dark-primary">
        Multi-Hop Graph
      </span>
    ),
    description:
      'Graph-powered career explorer that finds personalized, multi-hop learning paths from your existing skills to target developer roles.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Neo4j Driver', 'CognoDB', 'openCypher'],
    drawerTitle: 'Graph-Powered Pathfinding',
    drawerMeta: 'Neo4j · openCypher',
    drawerMetaClassName: 'font-mono text-mono-sm text-light-primary dark:text-dark-primary',
    drawerItems: [
      'Models skills, technologies, roles, and projects as graph nodes connected by LEADS_TO, RELATED_TO, REQUIRED_FOR, and USED_IN relationships.',
      'Finds shortest multi-hop career paths with variable-length openCypher traversal across parameterized server-side queries.',
      'Discovers reachable roles within six hops and visualizes paths with nodes, relationships, and direction.',
    ],
    demoUrl: 'https://dev-path-gamma.vercel.app/',
    githubUrl: 'https://github.com/sushantkumargupta104-prog/DevPath',
  },
  {
    id: 'debtradar-lume',
    drawerId: 'drawer-debtradar',
    category: 'ml',
    eyebrow: 'AI SECURITY & TECH DEBT',
    title: 'DebtRadar (Lume)',
    badge: (
      <span className="shrink-0 px-gutter-sm py-gutter-xs rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-mono-sm">
        AI-Powered
      </span>
    ),
    description:
      'AI-powered security and technical debt dashboard that visualizes codebase vulnerabilities, explains risks, and proposes automated remediation patches.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'D3.js', 'Supabase', 'Hugging Face'],
    drawerTitle: 'Risk Analysis & AutoFix',
    drawerMeta: 'D3.js · Mistral',
    drawerMetaClassName: 'font-mono text-mono-sm text-light-primary dark:text-dark-primary',
    drawerItems: [
      'Renders a D3.js force-directed codebase galaxy where node size reflects blast radius and complexity while color signals risk severity.',
      'Maps findings to OWASP Top 10 and CWE categories alongside repo security, trust, exploitability, and collapse-risk indicators.',
      'Uses Hugging Face Mistral models for non-technical risk explanations and click-to-deploy code patches with visual git-diff previews.',
    ],
    githubUrl: 'https://github.com/sushantkumargupta104-prog/Lume',
  },
  {
    id: 'folio',
    drawerId: 'drawer-folio',
    category: 'ml',
    eyebrow: 'PRIVACY-FIRST EXPENSE PWA',
    title: 'folio — Expense Tracking PWA',
    badge: (
      <span className="shrink-0 px-gutter-sm py-gutter-xs rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 font-mono text-mono-sm text-light-primary dark:text-dark-primary">
        On-device OCR
      </span>
    ),
    description:
      'Mobile-first PWA that scans receipts with browser-based OCR and organizes expenses in secure, device-local storage.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Tesseract.js', 'Dexie.js'],
    drawerTitle: 'Scan → Extract → Review',
    drawerMeta: 'Tesseract.js · Dexie',
    drawerMetaClassName: 'font-mono text-mono-sm text-light-primary dark:text-dark-primary',
    drawerItems: [
      'Captures or uploads receipts and runs OCR entirely in the browser with a single reused Tesseract.js worker and preprocessed image copies.',
      'Scores recognized text for bill indicators, extracts merchant, date, amount, and category, then lets users review and correct before saving.',
      'Stores bills and original image blobs in IndexedDB via Dexie with search, category filters, sorting, edit/delete, and an offline app shell.',
    ],
    demoUrl: 'https://folio-steel-chi-77.vercel.app/',
    githubUrl: 'https://github.com/sushantkumargupta104-prog/folio',
  },
]

const FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All projects' },
  { value: 'ml', label: 'AI & ML' },
  { value: 'backend', label: 'Backend Systems' },
]

const PAGE_SIZE = 2

const ACTION_BUTTON_LAYOUT =
  'inline-flex w-full min-[360px]:w-auto min-[360px]:flex-1 sm:flex-none items-center justify-center gap-gutter-xs whitespace-nowrap px-gutter-md py-gutter-sm sm:py-gutter-xs rounded border'

const ACTION_BUTTON_CLASS = `group hover-lift-sm neo-card ${ACTION_BUTTON_LAYOUT} transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2`

const DEMO_BUTTON_CLASS = `${ACTION_BUTTON_CLASS} bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary/80`

const GITHUB_BUTTON_CLASS = `${ACTION_BUTTON_CLASS} bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high`

type FilterChipProps = {
  value: ProjectFilter
  label: string
  active: boolean
  onSelect: (value: ProjectFilter) => void
}

function FilterChip({ value, label, active, onSelect }: FilterChipProps) {
  return (
    <button
      type="button"
      data-filter={value}
      aria-pressed={active}
      onClick={() => onSelect(value)}
      className={`project-filter-btn hover-lift-sm neo-card inline-flex items-center px-gutter-md py-gutter-sm sm:py-gutter-xs rounded-full border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
        active
          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
          : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
      }`}
    >
      <span className="font-label text-label-sm">{label}</span>
    </button>
  )
}

type ProjectCardProps = {
  project: Project
  visible: boolean
}

function ProjectCard({ project, visible }: ProjectCardProps) {
  const [drawerOpen, setDrawerOpen] = useState(true)

  return (
    <article
      data-category={project.category}
      hidden={!visible}
      className="project-card hover-lift neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-sm sm:gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
            {project.eyebrow}
          </span>
          <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            {project.title}
          </h3>
        </div>
        {project.badge}
      </header>

      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
        {project.description}
      </p>

      {/* Tech Stack Tags */}
      <div className="flex flex-wrap items-center gap-gutter-xs">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="neo-inset px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover-tag"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Expandable Architecture Drawer (Neomorphic Inset + Glass) */}
      <div
        id={project.drawerId}
        hidden={!drawerOpen}
        className="neo-inset bg-light-surface/70 dark:bg-dark-surface/70 border border-light-outline-variant/50 dark:border-dark-outline-variant/50 rounded-md p-gutter-md flex flex-col gap-gutter-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-xs border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
            {project.drawerTitle}
          </span>
          <span className={project.drawerMetaClassName}>{project.drawerMeta}</span>
        </div>
        <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-md">
          {project.drawerItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <footer className="flex flex-col gap-gutter-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
        <button
          type="button"
          data-drawer-target={project.drawerId}
          aria-expanded={drawerOpen}
          aria-controls={project.drawerId}
          onClick={() => setDrawerOpen((open) => !open)}
          className="group hover-lift-sm drawer-toggle-btn neo-card inline-flex w-full sm:w-auto items-center justify-center sm:justify-start gap-gutter-xs px-gutter-md py-gutter-sm sm:py-gutter-xs bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface rounded border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
        >
          <span className="material-symbols-outlined text-title-md icon-pop" aria-hidden="true">
            {drawerOpen ? 'unfold_less' : 'unfold_more'}
          </span>
          <span className="font-label text-label-sm">
            {drawerOpen ? 'Hide architecture' : 'Inspect architecture'}
          </span>
        </button>

        <div className="flex w-full flex-col min-[360px]:flex-row items-stretch min-[360px]:items-center gap-gutter-sm sm:w-auto">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo of ${project.title} (opens in a new tab)`}
              className={DEMO_BUTTON_CLASS}
            >
              <span className="material-symbols-outlined text-title-md icon-nudge-ur" aria-hidden="true">
                open_in_new
              </span>
              <span className="font-label text-label-sm">Live Demo</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              title="Live demo coming soon"
              className={`${ACTION_BUTTON_LAYOUT} border-light-outline-variant/50 dark:border-dark-outline-variant/50 bg-light-surface-container/60 dark:bg-dark-surface-container/60 text-light-on-surface-variant/70 dark:text-dark-on-surface-variant/70 font-label text-label-sm cursor-not-allowed select-none`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                hourglass_empty
              </span>
              <span>Demo soon</span>
            </span>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
            className={GITHUB_BUTTON_CLASS}
          >
            <span className="material-symbols-outlined text-title-md icon-pop" aria-hidden="true">
              code
            </span>
            <span className="font-label text-label-sm">GitHub</span>
          </a>
        </div>
      </footer>
    </article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filteredProjects = PROJECTS.filter(
    (project) => filter === 'all' || project.category === filter,
  )
  const visibleIds = new Set(filteredProjects.slice(0, visibleCount).map((project) => project.id))
  const showingCount = Math.min(visibleCount, filteredProjects.length)
  const remainingCount = Math.max(filteredProjects.length - visibleCount, 0)

  const handleFilterChange = (next: ProjectFilter) => {
    setFilter(next)
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <section
      id="projects"
      className="relative border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-xl sm:py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
              SELECTED WORK
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Engineering Projects
            </h2>
          </div>

          {/* Filter Chips */}
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {FILTERS.map((item) => (
              <FilterChip
                key={item.value}
                value={item.value}
                label={item.label}
                active={filter === item.value}
                onSelect={handleFilterChange}
              />
            ))}
          </div>
        </div>

        {/* Project Cards Grid: two projects visible at a time */}
        <div
          id="projects-grid"
          className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start"
        >
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              visible={visibleIds.has(project.id)}
            />
          ))}
        </div>

        <div className="flex flex-col items-center gap-gutter-sm pt-gutter-xs">
          {remainingCount > 0 && (
            <button
              id="show-more-projects"
              type="button"
              aria-controls="projects-grid"
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + PAGE_SIZE, filteredProjects.length),
                )
              }
              className="group hover-lift-sm neo-card glass-surface inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface rounded-full border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <span className="font-label text-label-lg">See more projects</span>
              <span className="material-symbols-outlined text-title-md icon-nudge-down" aria-hidden="true">
                expand_more
              </span>
            </button>
          )}
          <span
            id="projects-count"
            className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums"
            aria-live="polite"
          >
            Showing {showingCount} of {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </span>
        </div>
      </div>
    </section>
  )
}
