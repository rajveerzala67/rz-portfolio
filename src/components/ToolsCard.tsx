import type { SyntheticEvent } from 'react';

export interface ToolBadge {
  name: string;
  src: string;
  invert?: boolean;
}

const FALLBACK_ICON =
  'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg';

const ROW1: ToolBadge[] = [
  {
    name: 'HTML5',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS3',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    name: 'JavaScript',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'TypeScript',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'React.js',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Tailwind CSS',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    name: 'Node.js',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Express.js',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    invert: true,
  },
];

const ROW2: ToolBadge[] = [
  {
    name: 'MongoDB',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'MySQL',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  {
    name: 'Supabase',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
  },
  {
    name: 'AWS',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain.svg',
  },
  {
    name: 'Git',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
  {
    name: 'GitHub',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    invert: true,
  },
  {
    name: 'VS Code',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  },
  {
    name: 'Java',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  },
  {
    name: 'Python',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
];

function handleIconError(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_ICON;
}

interface MarqueeRowProps {
  items: ToolBadge[];
  direction: 'left' | 'right';
  rowId: string;
}

function MarqueeRow({ items, direction, rowId }: MarqueeRowProps) {
  return (
    <div className="tools-marquee__row">
      <div
        className={`tools-marquee__track tools-marquee__track--${direction}`}
      >
        {[0, 1].map((dupIndex) => (
          <div
            key={`${rowId}-g${dupIndex}`}
            className="tools-marquee__group"
            aria-hidden={dupIndex === 1}
          >
            {items.map((tool) => (
              <div key={`${rowId}-g${dupIndex}-${tool.name}`} className="tools-pill">
                <img
                  src={tool.src}
                  alt={dupIndex === 0 ? tool.name : ''}
                  className={`tools-pill__icon ${tool.invert ? 'tools-pill__icon--invert' : ''}`}
                  onError={handleIconError}
                />
                <span className="tools-pill__name">{tool.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ToolsCard() {
  return (
    <div className="tools-card" data-reveal="card">
      <div className="tools-card__head">
        <h3 className="tools-card__label">Skills &amp; Technologies</h3>
        <span className="tools-card__telemetry">
          <span className="tools-card__dot" aria-hidden="true" />
          17 ACTIVE TECHNOLOGIES
        </span>
      </div>

      <div className="tools-marquee">
        <MarqueeRow items={ROW1} direction="left" rowId="row1" />
        <MarqueeRow items={ROW2} direction="right" rowId="row2" />
        <div className="tools-card__fade tools-card__fade--left" aria-hidden="true" />
        <div className="tools-card__fade tools-card__fade--right" aria-hidden="true" />
      </div>
    </div>
  );
}

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="portfolio-section portfolio-section--tools"
      aria-label="Tools and Technologies"
    >
      <div className="section-shell">
        <div className="section-header" data-reveal="header">
          <div className="section-header__meta">
            <span className="section-eyebrow">TOOLS &amp; TECHNOLOGIES</span>
            <span className="section-telemetry-pill">ENGINEERING STACK // TELEMETRY</span>
          </div>
          <h2 className="section-title">SKILLS &amp; TECHNOLOGIES.</h2>
          <p className="section-desc">
            Languages, frontend frameworks, backend runtimes, databases, cloud services, and daily developer tooling.
          </p>
        </div>

        <ToolsCard />
      </div>
    </section>
  );
}

export default ToolsCard;
