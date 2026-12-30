import { Link } from 'react-router-dom'
import { ArrowUpRight, Briefcase, GraduationCap, MapPin } from 'lucide-react'

function About({ t }) {
  const a = t.aboutPage

  const activeCerts = a.certifications.filter((cert) => cert.status === 'active')
  const archivedCerts = a.certifications.filter((cert) => cert.status === 'archived')

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <p className="section-eyebrow">{a.eyebrow}</p>
          <h1 className="page-title">{a.title}</h1>
          <p className="page-description about-lead">{a.lead}</p>
        </header>

        <div className="about-intro-grid">
          <div className="about-bio-card">
            {a.paragraphs.map((paragraph) => (
              <p key={paragraph} className="detail-text">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="about-facts-card">
            <div className="fact-item">
              <MapPin size={18} className="fact-icon" />
              <div>
                <span className="meta-label">{a.quickFacts.locationLabel}</span>
                <p className="meta-value">{a.quickFacts.locationValue}</p>
              </div>
            </div>
            <div className="fact-item">
              <Briefcase size={18} className="fact-icon" />
              <div>
                <span className="meta-label">{a.quickFacts.focusLabel}</span>
                <p className="meta-value">{a.quickFacts.focusValue}</p>
              </div>
            </div>
            <div className="fact-item">
              <GraduationCap size={18} className="fact-icon" />
              <div>
                <span className="meta-label">{a.quickFacts.educationLabel}</span>
                <p className="meta-value">{a.quickFacts.educationValue}</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="about-block">
          <h2 className="about-block-title">{a.experienceTitle}</h2>
          <div className="experience-list">
            {a.experiences.map((exp) => (
              <article key={`${exp.org}-${exp.period}`} className="experience-card">
                <div className="experience-top">
                  <div>
                    <h3 className="experience-role">{exp.title}</h3>
                    <p className="experience-org">{exp.org}</p>
                  </div>
                  <span className="experience-period">{exp.period}</span>
                </div>
                {exp.description && <p className="detail-text">{exp.description}</p>}
                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="detail-list">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="about-block">
              <article className="detail-card">
                <h2 className="detail-card-title">{a.skillsTitle}</h2>
                <div className="stack-tags">
                  {a.technicalSkills.map((skill) => (
                    <span key={skill} className="tag-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
        </div>

            <div className="about-credentials-grid">
              <article className="detail-card">
                <h2 className="detail-card-title">{a.certificationsTitle}</h2>

                {activeCerts.length > 0 && (
                  <div className="cert-group">
                    <p className="cert-group-label">{a.certificationsActiveLabel}</p>
                    <div className="cert-list">
                      {activeCerts.map((cert) => (
                        <div key={cert.name} className="cert-item">
                          <span className="cert-name">{cert.name}</span>
                          <span className="cert-period">{cert.period}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {archivedCerts.length > 0 && (
                  <div className="cert-group cert-group-archived">
                    <p className="cert-group-label">{a.certificationsArchivedLabel}</p>
                    <div className="cert-list">
                      {archivedCerts.map((cert) => (
                        <div key={cert.name} className="cert-item">
                          <span className="cert-name">{cert.name}</span>
                          <span className="cert-period">{cert.period}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              <div className="about-side-stack">
                <article className="detail-card detail-card-sage">
                  <h2 className="detail-card-title">{a.languagesTitle}</h2>
                  <div className="language-list">
                    {a.languages.map((langItem) => (
                      <div key={langItem.name} className="language-item">
                        <span className="language-name">{langItem.name}</span>
                        <span className="language-level">{langItem.level}</span>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="detail-card detail-card-sage">
                  <h2 className="detail-card-title">{a.educationTitle}</h2>
                  <div className="education-list">
                    {a.educations.map((edu) => (
                      <div key={edu.institution} className="education-item">
                        <div className="experience-top">
                          <h3 className="edu-institution">{edu.institution}</h3>
                          <span className="experience-period">{edu.period}</span>
                        </div>
                        <p className="edu-program">{edu.program}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>

        <div className="contact-banner about-cta-banner">
          <div className="contact-banner-text">
            <h2 className="contact-title">{a.ctaTitle}</h2>
            <p className="contact-description">{a.ctaDescription}</p>
          </div>
          <div className="contact-actions">
            <Link to="/contact" className="btn btn-light">
              {a.ctaPrimary}
              <ArrowUpRight size={16} />
            </Link>
            <Link to="/projects" className="btn btn-outline-light">
              {a.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About