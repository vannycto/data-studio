import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { ProjectStatus, ProjectVisual } from '../components/ProjectCard'
import { projects } from '../data/projects'

const stageOrder = ['discovery', 'development', 'prototype', 'live']

function ProjectDetail({ lang, t }) {
  const { slug } = useParams()
  const currentIndex = projects.findIndex((item) => item.slug === slug)
  const project = currentIndex >= 0 ? projects[currentIndex] : null

  if (!project) {
    return (
      <section className="page-section">
        <div className="container stage-preview">
          <p className="stage-eyebrow">{t.pages.notFound.eyebrow}</p>
          <h1 className="stage-title">{t.pages.notFound.title}</h1>
          <p className="stage-description">{t.pages.notFound.description}</p>
          <div className="stage-links">
            <Link to="/projects" className="btn btn-primary">
              <ArrowLeft size={16} />
              {t.projectDetail.backToProjects}
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const content = project[lang]
  const activeStageIndex = stageOrder.indexOf(project.status)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <section className="page-section">
      <div className="container">
        <Link to="/projects" className="back-link">
          <ArrowLeft size={16} />
          {t.projectDetail.backToProjects}
        </Link>

        <header className="detail-header">
          <div className="detail-header-top">
            <ProjectStatus
              status={project.status}
              label={t.work.statuses[project.status]}
            />
            <span className="detail-category">{content.category}</span>
          </div>
          <h1 className="page-title">{content.title}</h1>
          <p className="page-description">{content.summary}</p>
        </header>

        <div className="detail-meta-grid">
          <div className="detail-meta-item">
            <span className="meta-label">{t.projectDetail.metaLabels.role}</span>
            <p className="meta-value">{content.role}</p>
          </div>
          <div className="detail-meta-item">
            <span className="meta-label">{t.projectDetail.metaLabels.status}</span>
            <p className="meta-value">{t.work.statuses[project.status]}</p>
          </div>
          <div className="detail-meta-item">
            <span className="meta-label">{t.projectDetail.metaLabels.timeline}</span>
            <p className="meta-value">{content.timeline}</p>
          </div>
          <div className="detail-meta-item">
            <span className="meta-label">{t.projectDetail.metaLabels.tools}</span>
            <p className="meta-value">{content.tools.join(' · ')}</p>
          </div>
        </div>

        <div className="detail-visual-banner">
          <ProjectVisual type={project.visualType} />
        </div>

        <div className="detail-roadmap">
          <p className="meta-label">{t.projectDetail.sections.roadmap}</p>
          <div className="stage-stepper">
            {stageOrder.map((stage, index) => {
              const stateClass =
                index < activeStageIndex
                  ? 'is-done'
                  : index === activeStageIndex
                    ? 'is-current'
                    : ''
              return (
                <div key={stage} className={`stepper-item ${stateClass}`}>
                  <span className="stepper-dot" aria-hidden="true" />
                  <span className="stepper-label">{t.work.statuses[stage]}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="detail-content-grid">
          <article className="detail-card">
            <h2 className="detail-card-title">{t.projectDetail.sections.overview}</h2>
            <p className="detail-text">{content.overview}</p>
          </article>

          <article className="detail-card">
            <h2 className="detail-card-title">{t.projectDetail.sections.problem}</h2>
            <p className="detail-text">{content.problem}</p>
          </article>

          <article className="detail-card">
            <h2 className="detail-card-title">{t.projectDetail.sections.goals}</h2>
            <ul className="detail-list">
              {content.goals.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="detail-card">
            <h2 className="detail-card-title">{t.projectDetail.sections.approach}</h2>
            <ul className="detail-list">
              {content.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="detail-card">
            <h2 className="detail-card-title">{t.projectDetail.sections.deliverables}</h2>
            <ul className="detail-list">
              {content.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="detail-card detail-card-sage">
            <h2 className="detail-card-title">{t.projectDetail.sections.nextSteps}</h2>
            <ul className="detail-list">
              {content.nextSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        <div className="detail-footer-bar">
          <Link to="/contact" className="btn btn-primary">
            {t.projectDetail.discussCta}
            <ArrowUpRight size={16} />
          </Link>

          {nextProject.slug !== project.slug && (
            <Link to={`/projects/${nextProject.slug}`} className="next-project-link">
              <span className="next-project-label">
                {t.projectDetail.nextProjectLabel}
              </span>
              <span className="next-project-title">
                {nextProject[lang].title}
                <ArrowUpRight size={16} />
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export default ProjectDetail