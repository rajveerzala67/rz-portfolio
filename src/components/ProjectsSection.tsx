import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { prefersReducedMotion } from '../utils/animationConfig';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const total = PROJECTS.length;

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentScroll = track.scrollLeft;

    setCanPrev(currentScroll > 8);
    setCanNext(currentScroll < maxScroll - 8);

    // If scrolled right to the end on desktop where 2 cards fit, snap active counter cleanly
    if (maxScroll > 0 && currentScroll >= maxScroll - 6) {
      setActiveIndex(cards.length - 1);
      return;
    }

    const trackLeft = track.getBoundingClientRect().left;
    let closestIdx = 0;
    let smallestDist = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const dist = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });

    return () => {
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToCard = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;

    const clamped = Math.max(0, Math.min(index, PROJECTS.length - 1));
    const targetCard = track.children[clamped] as HTMLElement | undefined;
    if (!targetCard) return;

    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    track.scrollTo({
      left: targetCard.offsetLeft,
      behavior,
    });
    setActiveIndex(clamped);
  }, []);

  const handleStep = (direction: -1 | 1) => {
    scrollToCard(activeIndex + direction);
  };

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section
      id="projects"
      className="portfolio-section portfolio-section--garage"
      aria-label="Engineering Portfolio — The Project Garage"
    >
      <div className="section-shell">
        <div className="section-header garage-header" data-reveal="header">
          <div className="section-header__meta">
            <span className="section-eyebrow">01 / THE PROJECT GARAGE</span>
            <span className="section-telemetry-pill">ENGINEERING PORTFOLIO // 05 BUILDS</span>
          </div>

          <div className="garage-header__row">
            <div>
              <h2 className="section-title">IDEAS BUILT INTO REALITY.</h2>
              <p className="section-desc">
                Every project is another opportunity to experiment, engineer and build something meaningful.
              </p>
            </div>

            {/* Carousel Controls + Live Counter */}
            <div className="garage-controls">
              <div className="garage-counter" aria-live="polite" aria-label={`Project ${activeIndex + 1} of ${total}`}>
                <span className="garage-counter__current">{formattedIndex}</span>
                <span className="garage-counter__sep">/</span>
                <span className="garage-counter__total">{formattedTotal}</span>
              </div>

              <div className="garage-arrows">
                <button
                  type="button"
                  className="garage-arrow-btn"
                  onClick={() => handleStep(-1)}
                  disabled={!canPrev}
                  aria-label="Previous project"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="garage-arrow-btn garage-arrow-btn--next"
                  onClick={() => handleStep(1)}
                  disabled={!canNext}
                  aria-label="Next project"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="garage-track-cue">
            <span className="garage-track-cue__line" aria-hidden="true" />
            <span className="garage-track-cue__text">
              <MoveHorizontal size={14} aria-hidden="true" />
              SCROLL OR USE ARROWS TO INSPECT ALL {formattedTotal} RACE BUILDS
            </span>
          </div>
        </div>

        {/* Horizontal Side-Scrolling Carousel */}
        <div className="garage-carousel-wrap">
          <div
            ref={trackRef}
            className="garage-carousel-track"
            role="region"
            aria-label="Horizontal project carousel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                handleStep(1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                handleStep(-1);
              }
            }}
          >
            {PROJECTS.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                isActive={idx === activeIndex}
              />
            ))}
          </div>
        </div>

        {/* Clickable Telemetry Pagination Bar */}
        <div className="garage-pagination" role="tablist" aria-label="Select project card">
          {PROJECTS.map((project, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`View ${project.raceLabel}: ${project.name}`}
                className={`garage-page-pill ${isSelected ? 'is-active' : ''}`}
                onClick={() => scrollToCard(idx)}
              >
                <span className="garage-page-pill__num">{project.number}</span>
                <span className="garage-page-pill__bar" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
