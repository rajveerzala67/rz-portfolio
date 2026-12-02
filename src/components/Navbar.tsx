import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import type { SectionId } from '../hooks/useActiveSection';

interface NavbarProps {
  activeSection: SectionId;
  isPastHero: boolean;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({ activeSection, isPastHero, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`f1-nav ${isPastHero ? 'f1-nav--dark' : 'f1-nav--hero'}`}
        aria-label="Primary Navigation"
      >
        <div className="f1-nav__inner">
          <a
            href="#home"
            className="f1-nav__brand"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
          >
            <span className="f1-nav__number">{PORTFOLIO.identity.raceNumber}</span>
            <span className="f1-nav__divider" aria-hidden="true" />
            <span className="f1-nav__name">{PORTFOLIO.identity.shortName}</span>
          </a>

          <nav className="f1-nav__links" aria-label="Portfolio sections">
            {PORTFOLIO.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`f1-nav__link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                >
                  <span className="f1-nav__link-idx">{item.index}</span>
                  <span>{item.label}</span>
                  <span className="f1-nav__indicator" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <div className="f1-nav__right">
            <div className="f1-nav__status" title={PORTFOLIO.identity.availability}>
              <span className="f1-nav__pulse" aria-hidden="true" />
              <span className="f1-nav__status-text">{PORTFOLIO.identity.availability}</span>
            </div>

            <button
              type="button"
              className="f1-nav__burger"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-pitwall-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-pitwall-nav"
        className={`f1-mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="f1-mobile-drawer__top">
          <span className="f1-mobile-drawer__tag">PIT WALL // NAVIGATION</span>
          <button
            type="button"
            className="f1-mobile-drawer__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="f1-mobile-drawer__list" aria-label="Mobile sections">
          {PORTFOLIO.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`f1-mobile-drawer__item ${isActive ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
              >
                <span className="f1-mobile-drawer__idx">{item.index}</span>
                <span className="f1-mobile-drawer__text">
                  <strong>{item.label}</strong>
                  <small>{item.subtitle}</small>
                </span>
              </a>
            );
          })}
        </nav>

        <div className="f1-mobile-drawer__footer">
          <div className="f1-nav__status f1-nav__status--drawer">
            <span className="f1-nav__pulse" aria-hidden="true" />
            <span>{PORTFOLIO.identity.availability}</span>
          </div>
          <p>{PORTFOLIO.identity.philosophy}</p>
        </div>
      </div>
    </>
  );
}

