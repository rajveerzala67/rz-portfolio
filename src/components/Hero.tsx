import { useRef } from 'react';
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO, type PortraitAssetPair } from '../data/portfolio';
import { useScrollProgress } from '../hooks/useScrollProgress';
import type { SectionId } from '../hooks/useActiveSection';
import { TransformationSection } from './TransformationSection';

interface HeroProps {
  pair: PortraitAssetPair;
  isMobile: boolean;
  onNavigate: (id: SectionId) => void;
}

export function Hero({ pair, isMobile, onNavigate }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { smoothedProgress } = useScrollProgress(heroRef);

  const percent = Math.round(smoothedProgress * 100);
  const isHelmetDominant = smoothedProgress >= 0.85;

  return (
    <section id="home" ref={heroRef} className="hero-section" aria-label="Home — The Driver">
      <div className="hero-sticky">
        <TransformationSection pair={pair} isMobile={isMobile} progress={smoothedProgress} />

        {/* Subtle outer vignette lines for editorial motorsport framing */}
        <div className="hero-hud__frame" aria-hidden="true" />

        {/* Left safe-zone driver identity card (Desktop/Tablet landscape) */}
        <div className="hero-hud__left">
          <div className="hero-telemetry-tag">
            <span className="hero-telemetry-tag__dot" aria-hidden="true" />
            <span>00 / THE DRIVER · #{PORTFOLIO.identity.raceNumber}</span>
          </div>

          <h1 className="hero-headline">{PORTFOLIO.identity.headline}</h1>
          <p className="hero-name">{PORTFOLIO.identity.name}</p>
          <p className="hero-role">{PORTFOLIO.identity.role}</p>
          <p className="hero-intro">{PORTFOLIO.identity.intro}</p>

          <div className="hero-actions">
            <a
              href={PORTFOLIO.links.resumePdf}
              download={PORTFOLIO.links.resumeFileName}
              target="_blank"
              rel="noopener noreferrer"
              className="f1-btn f1-btn--primary"
            >
              <Download size={16} aria-hidden="true" />
              <span>DOWNLOAD RESUME</span>
            </a>

            <a
              href={PORTFOLIO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="f1-btn f1-btn--secondary"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LINKEDIN</span>
            </a>

            <a
              href={PORTFOLIO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="f1-btn f1-btn--ghost"
            >
              <Github size={16} aria-hidden="true" />
              <span>GITHUB</span>
            </a>
          </div>
        </div>

        {/* Right safe-zone morph telemetry HUD (Desktop/Tablet landscape) */}
        <div className="hero-hud__right">
          <div className="hero-morph-card">
            <div className="hero-morph-card__head">
              <span>TRANSFORMATION TELEMETRY</span>
              <span className="hero-morph-card__pct">{percent}%</span>
            </div>

            <div className="hero-morph-card__track" aria-hidden="true">
              <div
                className="hero-morph-card__fill"
                style={{ width: `${Math.max(percent, 2)}%` }}
              />
            </div>

            <div className="hero-morph-card__states">
              <span className={smoothedProgress < 0.5 ? 'is-active' : ''}>HUMAN</span>
              <span className={smoothedProgress >= 0.5 ? 'is-active' : ''}>HELMET</span>
            </div>

            <p className="hero-morph-card__philosophy">{PORTFOLIO.identity.philosophy}</p>
          </div>

          <button
            type="button"
            className="hero-scroll-cue"
            onClick={() => onNavigate('projects')}
          >
            <span className="hero-scroll-cue__label">
              {isHelmetDominant ? 'EXPLORE THE GARAGE BELOW' : 'SCROLL TO TRANSFORM'}
            </span>
            <span className="hero-scroll-cue__sub">
              {isHelmetDominant ? 'ENTER SECTION 01 // PROJECTS' : 'SCROLL DOWN TO MORPH'}
            </span>
            <ArrowDown size={15} className="hero-scroll-cue__icon" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile compact bottom dock — sits cleanly below portrait without overlapping face or helmet */}
        <div className="hero-mobile-dock">
          <div className="hero-mobile-dock__top">
            <div>
              <p className="hero-mobile-dock__tag">00 / DRIVER #{PORTFOLIO.identity.raceNumber}</p>
              <h2 className="hero-mobile-dock__name">{PORTFOLIO.identity.name}</h2>
              <p className="hero-mobile-dock__headline">{PORTFOLIO.identity.headline}</p>
            </div>
            <div className="hero-mobile-dock__morph" aria-label={`Transformation progress ${percent}%`}>
              <span>{percent}%</span>
              <small>{isHelmetDominant ? 'HELMET' : 'MORPH'}</small>
            </div>
          </div>

          <p className="hero-mobile-dock__role">{PORTFOLIO.identity.role}</p>

          <div className="hero-mobile-dock__actions">
            <a
              href={PORTFOLIO.links.resumePdf}
              download={PORTFOLIO.links.resumeFileName}
              target="_blank"
              rel="noopener noreferrer"
              className="f1-btn f1-btn--primary f1-btn--sm"
            >
              <Download size={14} aria-hidden="true" />
              <span>RESUME</span>
            </a>
            <a
              href={PORTFOLIO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="f1-btn f1-btn--secondary f1-btn--sm"
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>LINKEDIN</span>
            </a>
            <a
              href={PORTFOLIO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="f1-btn f1-btn--ghost f1-btn--sm"
            >
              <Github size={14} aria-hidden="true" />
              <span>GITHUB</span>
            </a>
          </div>

          <div className="hero-mobile-dock__cue">
            <span>{isHelmetDominant ? 'EXPLORE THE GARAGE BELOW' : 'SCROLL TO TRANSFORM'}</span>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="hero-mobile-dock__jump"
            >
              GARAGE ↓
            </button>
          </div>
        </div>

        {/* Pit-lane gradient behind HUD cards so buttons & prompts stay razor sharp */}
        <div
          className="hero-garage-transition"
          style={{ opacity: Math.min(1, Math.max(0, (smoothedProgress - 0.82) / 0.18)) }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

