import { Link } from 'react-router-dom'
import { ArrowUpRight, Briefcase, ChartColumn, Database, Layers } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import { projects }  from '../data/projects'
import { siteConfig } from '../data/siteConfig'

const capabilityIcons = {
  bi: ChartColumn,
  server: Layers,
  database: Database,
  pm: Briefcase,
}

function HeroDataVisual({ label, nodes }) {
  return (
    <div className="hero-visual-card" aria-hidden="true">
      <div className="visual-card-top">
        <span className="visual-label">{label}</span>
        <div className="visual-dots">
          <span />
          <span />
          <span />
        </div>
      </div>

      <svg viewBox="0 0 380 230" className="hero-visual-svg">
        <defs>
          <pattern
            id="dotGrid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.2" fill="rgba(32, 44, 43, 0.14)" />
          </pattern>
        </defs>
        <rect width="380" height="230" rx="12" fill="url(#dotGrid)" />

        <rect x="24" y="24" width="150" height="72" rx="10" fill="#FFFFFF" stroke="rgba(32, 44, 43, 0.08)" />
        <rect x="38" y="42" width="44" height="7" rx="3.5" fill="#A6B7A8" />
        <rect x="38" y="57" width="106" height="10" rx="5" fill="#202C2B" />
        <rect x="38" y="75" width="72" height="6" rx="3" fill="#DCE5DD" />

        <rect x="194" y="24" width="162" height="72" rx="10" fill="#202C2B" />
        <rect x="210" y="62" width="14" height="20" rx="3" fill="#A6B7A8" />
        <rect x="232" y="52" width="14" height="30" rx="3" fill="#DCE5DD" />
        <rect x="254" y="44" width="14" height="38" rx="3" fill="#B66E55" />
        <rect x="276" y="56" width="14" height="26" rx="3" fill="#A6B7A8" />
        <rect x="298" y="38" width="14" height="44" rx="3" fill="#F5F4EF" />
        <rect x="320" y="48" width="14" height="34" rx="3" fill="#DCE5DD" />

        <rect x="24" y="116" width="332" height="90" rx="10" fill="#FFFFFF" stroke="rgba(32, 44, 43, 0.08)" />
        <path
          d="M44 182 C90 178 112 146 154 150 C196 154 222 128 266 138 C298 145 316 126 336 132"
          fill="none"
          stroke="#202C2B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M44 190 C94 188 116 164 158 168 C202 172 224 148 268 156 C298 162 318 148 336 150"
          fill="none"
          stroke="#B66E55"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
        <circle cx="154" cy="150" r="4.5" fill="#F5F4EF" stroke="#202C2B" strokeWidth="2.2" />
        <circle cx="266" cy="138" r="4.5" fill="#B66E55" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="336" cy="132" r="4.5" fill="#202C2B" />
      </svg>

      <div className="visual-node-row">
        {nodes.map((node, index) => (
          <span key={node} className="visual-node">
            <span className="visual-node-index">0{index + 1}</span>
            {node}
          </span>
        ))}
      </div>
    </div>
  )
}

function Home({ lang, t }) {
  const featuredSlugs = [
  'idx-tableau-bi',
  'ojk-tableau-server',
  'dkm-connect',
  'kedai-insight',
  ]
  const featuredProjects = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter(Boolean)
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">{t.hero.roleBadge}</span>
            <p className="section-eyebrow">{t.hero.eyebrow}</p>
            <h1 className="hero-title">{t.hero.title}</h1>
            <p className="hero-description">{t.hero.description}</p>

            <div className="hero-chips">
              {t.hero.chips.map((chip) => (
                <span key={chip} className="hero-chip">
                  {chip}
                </span>
              ))}
            </div>

            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">
                {t.hero.primaryCta}
                <ArrowUpRight size={17} />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="hero-visual-wrap">
            <HeroDataVisual
              label={t.hero.visualLabel}
              nodes={t.hero.visualNodes}
            />
          </div>
        </div>
      </section>

      <section className="work-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="section-eyebrow">{t.work.eyebrow}</p>
              <h2 className="section-title">{t.work.title}</h2>
              <p className="section-subtitle">{t.work.subtitle}</p>
            </div>
            <Link to="/projects" className="inline-link">
              {t.work.viewAllCta}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                lang={lang}
                statusLabel={t.work.statuses[project.status]}
                exploreCta={t.work.exploreCta}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="container">
          <p className="section-eyebrow">{t.capabilities.eyebrow}</p>
          <h2 className="section-title">{t.capabilities.title}</h2>

          <div className="capabilities-grid">
            {t.capabilities.items.map((item) => {
              const Icon = capabilityIcons[item.id] || Layers
              return (
                <article key={item.id} className="skill-card">
                  <div className="skill-icon">
                    <Icon size={20} />
                  </div>
                  <h3 className="skill-title">{item.title}</h3>
                  <p className="skill-description">{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="about-preview-section">
        <div className="container">
          <div className="about-preview-card">
            <div className="about-preview-main">
              <p className="section-eyebrow">{t.aboutPreview.eyebrow}</p>
              <h2 className="section-title">{t.aboutPreview.title}</h2>
              <p className="about-preview-description">
                {t.aboutPreview.description}
              </p>
              <Link to="/about" className="inline-link about-preview-link">
                {t.aboutPreview.cta}
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="about-focus-panel">
              <p className="about-focus-title">{t.aboutPreview.focusTitle}</p>
              <ul className="about-focus-list">
                {t.aboutPreview.focusItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta-section">
        <div className="container">
          <div className="contact-banner">
            <div className="contact-banner-text">
              <p className="section-eyebrow contact-eyebrow">
                {t.contactSection.eyebrow}
              </p>
              <h2 className="contact-title">{t.contactSection.title}</h2>
              <p className="contact-description">
                {t.contactSection.description}
              </p>
            </div>

            <div className="contact-actions">
                <a href={siteConfig.emailHref} className="btn btn-light">
                    {t.contactSection.email}
                    <ArrowUpRight size={16} />
                </a>
                <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light"
                >
                    {t.contactSection.linkedin}
                    <ArrowUpRight size={16} />
                </a>
                <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light"
                >
                    {t.contactSection.github}
                    <ArrowUpRight size={16} />
                </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home