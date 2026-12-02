import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Briefcase, GraduationCap, X, ZoomIn } from 'lucide-react';

const CERTIFICATE_IMAGE = '/public_items/intership-certificate.jpg';

export function AcademicsSection() {
  const [certModalOpen, setCertModalOpen] = useState(false);

  // Lock background scroll and allow Escape key to close the certificate modal
  useEffect(() => {
    if (!certModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCertModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certModalOpen]);

  return (
    <section
      id="academics"
      className="portfolio-section portfolio-section--academics"
      aria-label="Academics and Experience — Education and Internship"
    >
      {/* Top anchor preserving compatibility with existing #education navigation links */}
      <span id="education" className="academics-anchor" aria-hidden="true" />

      <div className="section-shell">
        <div className="section-header" data-reveal="header">
          <div className="section-header__meta">
            <span className="section-eyebrow">ACADEMICS &amp; EXPERIENCE</span>
            <span className="section-telemetry-pill">DRIVER PROFILE // TELEMETRY</span>
          </div>
          <h2 className="section-title">EDUCATION &amp; INTERNSHIP</h2>
        </div>

        <div className="academics-grid">
          {/* Left Card: MY ACADEMICS */}
          <article className="academics-card academics-card--red" data-reveal="card">
            <div className="academics-card__stripe" aria-hidden="true" />

            <header className="academics-card__head">
              <div className="academics-card__head-left">
                <div className="academics-card__icon academics-card__icon--red" aria-hidden="true">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <div className="academics-card__tags">
                    <span className="academics-card__tag">DRIVER DEVELOPMENT</span>
                    <span className="academics-card__subtag">ACADEMIC RECORD</span>
                  </div>
                  <h3 className="academics-card__title">MY ACADEMICS</h3>
                </div>
              </div>
              <span className="academics-card__num" aria-hidden="true">
                01
              </span>
            </header>

            <div className="academics-entity">
              <div className="academics-entity__row">
                <div className="academics-logo-badge" aria-label="Silver Oak University">
                  <span>SOU</span>
                </div>
                <div className="academics-entity__info">
                  <strong className="academics-entity__name">Silver Oak University</strong>
                  <p className="academics-entity__sub">
                    Bachelor of Technology (B.Tech) in Computer Engineering
                  </p>
                </div>
              </div>

              <div className="academics-telemetry-row">
                <div className="academics-telemetry-cell">
                  <span className="academics-telemetry-cell__label">DURATION</span>
                  <strong className="academics-telemetry-cell__val">2023 - 2027</strong>
                </div>

                <div className="academics-telemetry-cell academics-telemetry-cell--cgpa">
                  <span className="academics-telemetry-cell__label">CGPA</span>
                  <div className="academics-cgpa-readout">
                    <strong>8.33</strong>
                    <span className="academics-cgpa-readout__bar" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            <div className="academics-log">
              <span className="academics-log__label">ACADEMIC RECORD // HIGHLIGHTS</span>
              <ul className="academics-bullets">
                <li>
                  <span className="academics-bullets__idx">01</span>
                  <p>
                    Pursuing <strong>Bachelor of Technology (B.Tech) in Computer Engineering</strong>{' '}
                    at <strong>Silver Oak University</strong> (<strong>2023-2027</strong>).
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">02</span>
                  <p>
                    Currently maintaining a <strong>CGPA of 8.33</strong>, demonstrating consistent
                    academic performance and dedication to learning.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">03</span>
                  <p>
                    Built a strong foundation in <strong>Programming</strong>,{' '}
                    <strong>Data Structures</strong>, <strong>Database Management Systems</strong>,
                    and <strong>Software Engineering</strong>.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">04</span>
                  <p>
                    Studied core subjects including <strong>Computer Networks</strong>,{' '}
                    <strong>Cybersecurity</strong>, <strong>Cloud Computing</strong>, and{' '}
                    <strong>Web Technologies</strong>.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">05</span>
                  <p>
                    Applied theoretical concepts through <strong>practical projects</strong>,{' '}
                    <strong>laboratory work</strong>, and{' '}
                    <strong>full-stack web development</strong>.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">06</span>
                  <p>
                    Continuously enhancing technical skills through <strong>online courses</strong>,{' '}
                    <strong>self-learning</strong>, and{' '}
                    <strong>hands-on project development</strong>.
                  </p>
                </li>
              </ul>
            </div>
          </article>

          {/* Right Card: INTERNSHIP EXPERIENCE */}
          <article className="academics-card academics-card--blue" data-reveal="card">
            <div className="academics-card__stripe" aria-hidden="true" />

            <header className="academics-card__head">
              <div className="academics-card__head-left">
                <div className="academics-card__icon academics-card__icon--blue" aria-hidden="true">
                  <Briefcase size={20} />
                </div>
                <div>
                  <div className="academics-card__tags">
                    <span className="academics-card__tag academics-card__tag--blue">
                      PROFESSIONAL TRAINING
                    </span>
                    <span className="academics-card__subtag">CAREER EXPERIENCE</span>
                  </div>
                  <h3 className="academics-card__title">INTERNSHIP EXPERIENCE</h3>
                </div>
              </div>
              <span className="academics-card__num" aria-hidden="true">
                02
              </span>
            </header>

            <div className="academics-entity">
              <div className="academics-entity__row">
                <div
                  className="academics-logo-badge academics-logo-badge--blue"
                  aria-label="Lemtoj Infotech"
                >
                  <span>LI</span>
                </div>
                <div className="academics-entity__info">
                  <strong className="academics-entity__name">Lemtoj Infotech</strong>
                  <p className="academics-entity__sub">Jr. React Developer</p>
                </div>
              </div>

              <div className="academics-telemetry-row">
                <div className="academics-telemetry-cell">
                  <span className="academics-telemetry-cell__label">DURATION</span>
                  <strong className="academics-telemetry-cell__val">Jun 2025 - Jul 2025</strong>
                </div>

                <div className="academics-telemetry-cell">
                  <span className="academics-telemetry-cell__label">DISCIPLINE</span>
                  <strong className="academics-telemetry-cell__val">Frontend Engineering</strong>
                </div>
              </div>
            </div>

            <div className="academics-log">
              <span className="academics-log__label">CAREER EXPERIENCE // HIGHLIGHTS</span>
              <ul className="academics-bullets academics-bullets--blue">
                <li>
                  <span className="academics-bullets__idx">01</span>
                  <p>
                    Completed an Internship at <strong>Lemtoj Info.Tech</strong> as a{' '}
                    <strong>Jr. React Developer</strong>, gaining practical experience in modern{' '}
                    <strong>frontend development</strong>.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">02</span>
                  <p>
                    Developed and customized <strong>reusable React components</strong> to build{' '}
                    <strong>responsive and interactive user interfaces</strong>.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">03</span>
                  <p>
                    Worked with <strong>JSX</strong>, <strong>Hooks</strong>, <strong>Props</strong>,{' '}
                    <strong>State Management</strong>, and{' '}
                    <strong>Component-Based Architecture</strong> in real-world projects.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">04</span>
                  <p>
                    Collaborated with the development team to implement <strong>UI features</strong>{' '}
                    and improve <strong>application performance</strong>.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">05</span>
                  <p>
                    Enhanced skills in <strong>JavaScript</strong>, <strong>React.js</strong>,{' '}
                    <strong>API Integration</strong>, and <strong>Responsive Web Design</strong>{' '}
                    through hands-on development.
                  </p>
                </li>
                <li>
                  <span className="academics-bullets__idx">06</span>
                  <p>
                    Gained industry exposure to professional <strong>development workflows</strong>,{' '}
                    <strong>debugging</strong>, <strong>version control</strong>, and{' '}
                    <strong>best coding practices</strong>.
                  </p>
                </li>
              </ul>
            </div>

            {/* Certificate Preview */}
            <div className="academics-cert">
              <div className="academics-cert__head">
                <span className="academics-log__label">CERTIFICATION LOG</span>
                <h4 className="academics-cert__title">COMPLETION CERTIFICATE</h4>
              </div>

              <button
                type="button"
                className="academics-cert__preview"
                onClick={() => setCertModalOpen(true)}
                aria-label="Open Lemtoj Infotech internship completion certificate full screen"
              >
                <img
                  src={CERTIFICATE_IMAGE}
                  alt="Lemtoj Infotech Internship Completion Certificate"
                  loading="lazy"
                  className="academics-cert__thumb"
                />
                <span className="academics-cert__overlay" aria-hidden="true">
                  <span className="academics-cert__cta">
                    <ZoomIn size={16} />
                    <span>VIEW CERTIFICATE</span>
                  </span>
                </span>
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* Portal-based Full-Screen Certificate Viewer Modal */}
      {certModalOpen &&
        createPortal(
          <div
            className="cert-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Lemtoj Infotech Completion Certificate"
            onClick={() => setCertModalOpen(false)}
          >
            <div className="cert-modal__bar" onClick={(e) => e.stopPropagation()}>
              <div className="cert-modal__meta">
                <span className="cert-modal__tag">CERTIFICATION LOG</span>
                <strong>Lemtoj Infotech — Completion Certificate</strong>
              </div>
              <button
                type="button"
                className="cert-modal__close"
                onClick={() => setCertModalOpen(false)}
                aria-label="Close certificate viewer"
                autoFocus
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="cert-modal__stage" onClick={(e) => e.stopPropagation()}>
              <img
                src={CERTIFICATE_IMAGE}
                alt="Lemtoj Infotech Internship Completion Certificate for Rajveersinh Gajendrasinh Zala"
                className="cert-modal__img"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

