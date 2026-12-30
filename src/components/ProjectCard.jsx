import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export function ProjectStatus({ status, label }) {
  return (
    <span className={`status-badge status-${status}`}>
      <span className="status-dot" aria-hidden="true" />
      {label}
    </span>
  )
}

export function ProjectVisual({ type }) {
  if (type === 'kedai') {
    return (
      <svg
        viewBox="0 0 360 140"
        className="project-visual-svg"
        aria-hidden="true"
      >
        <g stroke="rgba(32, 44, 43, 0.08)" strokeWidth="1">
          <line x1="24" y1="30" x2="336" y2="30" />
          <line x1="24" y1="68" x2="336" y2="68" />
          <line x1="24" y1="106" x2="336" y2="106" />
        </g>
        <rect x="44" y="76" width="26" height="44" rx="5" fill="#A6B7A8" />
        <rect x="86" y="54" width="26" height="66" rx="5" fill="#DCE5DD" />
        <rect x="128" y="64" width="26" height="56" rx="5" fill="#A6B7A8" />
        <rect x="170" y="38" width="26" height="82" rx="5" fill="#202C2B" />
        <rect x="212" y="50" width="26" height="70" rx="5" fill="#B66E55" />
        <rect x="254" y="32" width="26" height="88" rx="5" fill="#202C2B" opacity="0.85" />
        <rect x="296" y="46" width="26" height="74" rx="5" fill="#A6B7A8" />
        <path
          d="M57 68 L99 46 L141 56 L183 30 L225 42 L267 24 L309 38"
          fill="none"
          stroke="#B66E55"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="183" cy="30" r="4" fill="#F5F4EF" stroke="#202C2B" strokeWidth="2" />
        <circle cx="267" cy="24" r="4" fill="#F5F4EF" stroke="#B66E55" strokeWidth="2" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 360 140"
      className="project-visual-svg"
      aria-hidden="true"
    >
      <g stroke="rgba(32, 44, 43, 0.14)" strokeWidth="2" fill="none">
        <path d="M52 70 H130" />
        <path d="M130 70 C165 70 165 36 204 36 H250" />
        <path d="M130 70 H250" />
        <path d="M130 70 C165 70 165 104 204 104 H250" />
      </g>
      <rect x="28" y="50" width="56" height="40" rx="10" fill="#202C2B" />
      <circle cx="56" cy="70" r="8" fill="#B66E55" />

      <rect x="216" y="20" width="112" height="32" rx="8" fill="#FFFFFF" stroke="#DCE5DD" strokeWidth="1.5" />
      <rect x="230" y="32" width="50" height="8" rx="4" fill="#A6B7A8" />
      <circle cx="308" cy="36" r="5" fill="#B66E55" />

      <rect x="216" y="54" width="112" height="32" rx="8" fill="#FFFFFF" stroke="#DCE5DD" strokeWidth="1.5" />
      <rect x="230" y="66" width="66" height="8" rx="4" fill="#202C2B" opacity="0.8" />
      <circle cx="308" cy="70" r="5" fill="#A6B7A8" />

      <rect x="216" y="88" width="112" height="32" rx="8" fill="#FFFFFF" stroke="#DCE5DD" strokeWidth="1.5" />
      <rect x="230" y="100" width="42" height="8" rx="4" fill="#DCE5DD" />
      <circle cx="308" cy="104" r="5" fill="#202C2B" />

      <circle cx="130" cy="70" r="7" fill="#F5F4EF" stroke="#202C2B" strokeWidth="2.5" />
    </svg>
  )
}

function ProjectCard({ project, lang, statusLabel, exploreCta }) {
  const content = project[lang]

  return (
    <article className="project-card">
      <div className="project-visual">
        <ProjectVisual type={project.visualType} />
      </div>

      <div className="project-card-body">
        <div className="project-card-meta">
          <ProjectStatus status={project.status} label={statusLabel} />
        </div>

        <p className="project-category">{content.category}</p>
        <h3 className="project-title">{content.title}</h3>
        <p className="project-summary">{content.summary}</p>

        <div className="project-tags">
          {content.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>

        <Link to={`/projects/${project.slug}`} className="project-link">
          {exploreCta}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export default ProjectCard