import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO } from '../data/portfolio';

export type SectionId = (typeof PORTFOLIO.navigation)[number]['id'];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [isPastHero, setIsPastHero] = useState(false);

  const scrollToSection = useCallback((id: SectionId, updateHash = true) => {
    const target = document.getElementById(id);
    if (!target) return;

    const behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

    target.scrollIntoView({ behavior, block: 'start' });
    setActiveSection(id);

    if (updateHash && window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO.navigation.map((item) => item.id);

    const detectActive = () => {
      const viewportMarker = window.innerHeight * 0.35;
      let current: SectionId = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMarker) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));

      const homeEl = document.getElementById('home');
      if (homeEl) {
        const homeRect = homeEl.getBoundingClientRect();
        setIsPastHero(homeRect.bottom <= window.innerHeight * 0.25);
      }
    };

    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as SectionId;
      if (sectionIds.includes(hash)) {
        scrollToSection(hash, false);
      }
    };

    detectActive();
    if (window.location.hash) {
      const initial = window.location.hash.replace('#', '') as SectionId;
      if (sectionIds.includes(initial) && initial !== 'home') {
        requestAnimationFrame(() => scrollToSection(initial, false));
      }
    }

    window.addEventListener('scroll', detectActive, { passive: true });
    window.addEventListener('resize', detectActive, { passive: true });
    window.addEventListener('hashchange', onHashChange);

    return () => {
      window.removeEventListener('scroll', detectActive);
      window.removeEventListener('resize', detectActive);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [scrollToSection]);

  return { activeSection, isPastHero, scrollToSection };
}

