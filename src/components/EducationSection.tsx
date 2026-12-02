import { Award, ExternalLink, GraduationCap, Layers } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

export function EducationSection() {
  const { education } = PORTFOLIO;

  return (
    <section id="education" className="portfolio-section portfolio-section--education">
      <div className="section-shell">
        <div className="section-header" data-reveal="header">
          <div className="section-header__meta">
            <span className="section-eyebrow">03 / DRIVER DEVELOPMENT</span>
            <span className="section-telemetry-pill">ENGINEERING TELEMETRY</span>
          </div>
          <h2 className="section-title">KNOWLEDGE IS MY ENGINE.</h2>
          <p className="section-desc">
            Academic foundations in computer engineering paired with full-stack and applied AI systems.
          </p>
        </div>

        <div className="edu-dashboard">
          {/* Primary Academic Telemetry Card */}
          <div className="edu-panel edu-panel--primary" data-reveal="card">
            <div className="edu-panel__head">
              <div className="edu-panel__icon">
                <GraduationCap size={20} aria-hidden="true" />
              </div>
              <div>
                <span className="edu-panel__code">ACAD-01 // UNDERGRADUATE</span>
                <h3 className="edu-panel__title">{education.university.toUpperCase()}</h3>
              </div>
            </div>

            <div className="edu-specs">
              <div className="edu-spec">
                <span className="edu-spec__label">DEGREE</span>
                <strong className="edu-spec__val">{education.degree}</strong>
              </div>
              <div className="edu-spec">
                <span className="edu-spec__label">BRANCH</span>
                <strong className="edu-spec__val">{education.branch}</strong>
              </div>
              <div className="edu-spec">
                <span className="edu-spec__label">SEMESTER</span>
                <strong className="edu-spec__val">{education.semester}</strong>
              </div>
              <div className="edu-spec">
                <span className="edu-spec__label">ACADEMIC YEAR</span>
                <strong className="edu-spec__val">{education.academicYear}</strong>
              </div>
            </div>

            <div className="edu-cgpa-box">
              <div>
                <span className="edu-spec__label">CURRENT CGPA / CPI</span>
                <p className="edu-cgpa-box__note">Verified academic standing at Silver Oak University</p>
              </div>
              <div className="edu-cgpa-box__value" aria-label={`CGPA ${education.cgpa} out of 10`}>
                <span>{education.cgpa}</span>
                <small>/ 10</small>
              </div>
            </div>

            <div className="edu-previous">
              <span className="edu-spec__label">FOUNDATION // {education.previous.year}</span>
              <p className="edu-previous__main">
                {education.previous.title} — {education.previous.school}
              </p>
              <span className="edu-previous__score">Score: {education.previous.score}</span>
            </div>
          </div>

          {/* Certifications & Participations */}
          <div className="edu-panel edu-panel--certs" data-reveal="card">
            <div className="edu-panel__head">
              <div className="edu-panel__icon edu-panel__icon--blue">
                <Award size={20} aria-hidden="true" />
              </div>
              <div>
                <span className="edu-panel__code">CRED-02 // VERIFIED TRAINING</span>
                <h3 className="edu-panel__title">CERTIFICATIONS &amp; EVENTS</h3>
              </div>
            </div>

            <div className="cert-list">
              {education.certifications.map((cert) => (
                <div key={cert.title} className="cert-item">
                  <div>
                    <strong className="cert-item__title">{cert.title}</strong>
                    <span className="cert-item__issuer">{cert.issuer}</span>
                  </div>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-item__link"
                      aria-label={`View credential for ${cert.title}`}
                    >
                      <span>CREDENTIAL</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Knowledge Matrix */}
        <div className="skills-matrix" data-reveal="card">
          <div className="skills-matrix__head">
            <div className="skills-matrix__title-wrap">
              <Layers size={18} aria-hidden="true" />
              <h3>TECHNICAL TELEMETRY STACK</h3>
            </div>
            <span className="skills-matrix__sub">CORE ENGINEERING CAPABILITIES</span>
          </div>

          <div className="skills-grid">
            {education.skillGroups.map((group) => (
              <div key={group.id} className="skill-cluster">
                <div className="skill-cluster__head">
                  <span className="skill-cluster__code">{group.code}</span>
                  <h4 className="skill-cluster__title">{group.category}</h4>
                </div>
                <div className="skill-cluster__items">
                  {group.items.map((skill) => (
                    <span key={skill} className="tech-chip tech-chip--bright">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

