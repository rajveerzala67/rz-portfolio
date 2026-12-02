import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  isActive: boolean;
}

export function ProjectCard({ project, isActive }: ProjectCardProps) {
  const isRed = project.accent === 'red';

  return (
    <article
      className={`f1-garage-card ${isRed ? 'f1-garage-card--red' : 'f1-garage-card--blue'} ${
        isActive ? 'is-active' : ''
      }`}
      data-reveal="card"
      aria-label={`${project.raceLabel}: ${project.name}`}
    >
      {/* Top racing stripe & pit-bay hairline */}
      <div className="f1-garage-card__stripe" aria-hidden="true" />

      {/* Header */}
      <header className="f1-garage-card__header">
        <div className="f1-garage-card__head-left">
          <div className="f1-garage-card__meta-row">
            <span className="f1-garage-card__race-label">{project.raceLabel}</span>
            <span className="f1-garage-card__category">{project.category}</span>
          </div>
          <h3 className="f1-garage-card__title">{project.name}</h3>
        </div>

        <div className="f1-garage-card__num-wrap" aria-hidden="true">
          <span className="f1-garage-card__number">{project.number}</span>
          <span className="f1-garage-card__chevron" />
        </div>
      </header>

      {/* Project Screenshot */}
      <div className="f1-garage-card__media">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="f1-garage-card__img"
        />
        <div className="f1-garage-card__scrim" aria-hidden="true" />

        <div className="f1-garage-card__media-bar">
          <span className="f1-garage-card__telemetry-badge">
            BAY {project.number} // LIVE BUILD
          </span>
          <div className="f1-garage-card__quick-links">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="f1-garage-card__icon-link"
              aria-label={`Open GitHub repository for ${project.name}`}
              title="GitHub Repository"
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="f1-garage-card__icon-link f1-garage-card__icon-link--red"
              aria-label={`Open Live Demo for ${project.name}`}
              title="Live Demo"
            >
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Technical Information */}
      <div className="f1-garage-card__body">
        <div className="f1-garage-card__spec-block">
          <span className="f1-garage-card__sublabel">TECHNICAL SPECIFICATIONS</span>
          <div className="f1-garage-card__tech">
            {project.technologies.map((tech) => (
              <span key={tech} className="f1-tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="f1-garage-card__log-block">
          <span className="f1-garage-card__sublabel">DEVELOPMENT LOG</span>
          <ul className="f1-garage-card__log-list">
            {project.descriptionPoints.map((segments, idx) => (
              <li key={idx}>
                <span className="f1-garage-card__bullet-idx">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p>
                  {segments.map((seg, sIdx) =>
                    seg.highlight ? (
                      <strong key={sIdx} className="f1-garage-highlight">
                        {seg.text}
                      </strong>
                    ) : (
                      <span key={sIdx}>{seg.text}</span>
                    )
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Actions */}
      <footer className="f1-garage-card__footer">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="f1-garage-btn f1-garage-btn--primary"
        >
          <span>Live Demo</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="f1-garage-btn f1-garage-btn--secondary"
        >
          <Github size={16} aria-hidden="true" />
          <span>GitHub Repo</span>
        </a>
      </footer>
    </article>
  );
}
