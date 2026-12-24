import { useState, type ReactNode } from 'react'
import { GITHUB_URL } from '../constants'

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
  footerNote: ReactNode
}

const PROJECTS: Project[] = [
  {
    id: 'delay-risk-classification',
    drawerId: 'drawer-ml',
    category: 'ml',
    eyebrow: 'MACHINE LEARNING PIPELINE',
    title: 'Delay Risk Classification System',
    badge: (
      <span className="px-gutter-sm py-gutter-xs rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-mono-sm tabular-nums">
        92% Acc
      </span>
    ),
    description:
      'Supervised ML pipeline predicting project delay risks across 13,790+ historical ERP project records, comparing Logistic Regression and Support Vector Machine models.',
    stack: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib'],
    drawerTitle: 'Pipeline & Evaluation Metrics',
    drawerMeta: 'F1: 90.4%',
    drawerMetaClassName: 'font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums',
    drawerItems: [
      <>
        Cleaned and engineered features across{' '}
        <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
          13,790+
        </span>{' '}
        historical ERP project records.
      </>,
      'Benchmarked Logistic Regression against Support Vector Machine (SVM) classifiers.',
      'Visualized class distributions, confusion matrices, and precision-recall trade-offs via Matplotlib.',
    ],
    footerNote: (
      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        DVC ERP Dataset
      </span>
    ),
  },
  {
    id: 'niyama-workflow-engine',
    drawerId: 'drawer-niyama',
    category: 'backend',
    eyebrow: 'BACKEND WORKFLOW ENGINE',
    title: 'Niyama — Rule & Approval Engine',
    badge: (
      <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 font-mono text-mono-sm text-light-primary dark:text-dark-primary">
        Event-Driven
      </span>
    ),
    description:
      'Backend-first rule and approval workflow engine that evaluates configurable business rules and automates approval decisions without application redeployment.',
    stack: ['Node.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Redis'],
    drawerTitle: 'System Architecture',
    drawerMeta: 'Prisma · BullMQ',
    drawerMetaClassName: 'font-mono text-mono-sm text-light-primary dark:text-dark-primary',
    drawerItems: [
      'Designed event-driven workflows with conditional rule evaluation and automated routing via PostgreSQL and Prisma ORM.',
      'Decoupled audit logging and background jobs using BullMQ and Redis to preserve low API response latency.',
      'Supports hot-swappable rule definitions with zero application redeployment.',
    ],
    footerNote: (
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
      >
        <span>View GitHub</span>
        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
          open_in_new
        </span>
      </a>
    ),
  },
]

const FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All projects' },
  { value: 'ml', label: 'AI & ML' },
  { value: 'backend', label: 'Backend Systems' },
]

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
      className={`project-filter-btn neo-card inline-flex items-center px-gutter-md py-gutter-xs rounded-full border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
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
      className="project-card neo-card glass-surface bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
    >
      <header className="flex items-start justify-between gap-gutter-md">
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
            className="neo-inset px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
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
        <div className="flex items-center justify-between border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-gutter-xs">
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

      <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
        <button
          type="button"
          data-drawer-target={project.drawerId}
          aria-expanded={drawerOpen}
          aria-controls={project.drawerId}
          onClick={() => setDrawerOpen((open) => !open)}
          className="drawer-toggle-btn neo-card inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface rounded border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {drawerOpen ? 'unfold_less' : 'unfold_more'}
          </span>
          <span className="font-label text-label-sm">
            {drawerOpen ? 'Hide architecture' : 'Inspect architecture'}
          </span>
        </button>
        {project.footerNote}
      </footer>
    </article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all')

  return (
    <section
      id="projects"
      className="relative border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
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
                onSelect={setFilter}
              />
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              visible={filter === 'all' || project.category === filter}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
