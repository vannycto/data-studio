import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

const statusFilters = ['all', 'discovery', 'development', 'prototype', 'live']

function Projects({ lang, t }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.status === activeFilter)

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <p className="section-eyebrow">{t.projectsPage.eyebrow}</p>
          <h1 className="page-title">{t.projectsPage.title}</h1>
          <p className="page-description">{t.projectsPage.description}</p>
        </header>

        <div className="filter-row" role="tablist" aria-label="Filter projects by status">
          {statusFilters.map((status) => {
            const label =
              status === 'all'
                ? t.projectsPage.filterAll
                : t.work.statuses[status]
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={activeFilter === status}
                className={`filter-pill ${activeFilter === status ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(status)}
              >
                {label}
              </button>
            )
          })}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                lang={lang}
                statusLabel={t.work.statuses[project.status]}
                exploreCta={t.work.exploreCta}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state-card">
            <p>{t.projectsPage.emptyState}</p>
          </div>
        )}

        <div className="upcoming-card">
          <div>
            <h2 className="upcoming-title">{t.projectsPage.roadmapNoteTitle}</h2>
            <p className="upcoming-description">
              {t.projectsPage.roadmapNoteDescription}
            </p>
          </div>
          <ul className="upcoming-list">
            {t.projectsPage.upcomingItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Projects