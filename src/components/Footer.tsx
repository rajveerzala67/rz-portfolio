import { PORTFOLIO } from '../data/portfolio';
import type { SectionId } from '../hooks/useActiveSection';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="f1-footer">
      <div className="f1-footer__kerb" aria-hidden="true" />
      <div className="section-shell f1-footer__inner">
        <div className="f1-footer__brand">
          <span className="f1-footer__num">#{PORTFOLIO.identity.raceNumber}</span>
          <div>
            <strong>{PORTFOLIO.identity.name}</strong>
            <p>{PORTFOLIO.identity.philosophy}</p>
          </div>
        </div>

        <nav className="f1-footer__nav" aria-label="Footer navigation">
          {PORTFOLIO.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="f1-footer__copy">
          © {new Date().getFullYear()} {PORTFOLIO.identity.name}. BUILT FOR PERFORMANCE.
        </p>
      </div>
    </footer>
  );
}

