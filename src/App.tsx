import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GlobalLoader } from './components/GlobalLoader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicsSection } from './components/AcademicsSection';
import { ToolsSection } from './components/ToolsCard';
import { MusicPlayer } from './components/MusicPlayer';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { useResponsiveAssets } from './hooks/useResponsiveAssets';
import { useActiveSection } from './hooks/useActiveSection';
import { MOTION_TIMING, prefersReducedMotion } from './utils/animationConfig';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const { isMobile, pair, loaded } = useResponsiveAssets();
  const { activeSection, isPastHero, scrollToSection } = useActiveSection();
  const [loaderDone, setLoaderDone] = useState(false);
  const sectionsRootRef = useRef<HTMLDivElement>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  // GSAP ScrollTrigger reveals strictly scoped to portfolio sections below the Hero
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = sectionsRootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const headers = gsap.utils.toArray<HTMLElement>('[data-reveal="header"]', root);
      headers.forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: MOTION_TIMING.revealDuration,
          ease: MOTION_TIMING.revealEase,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const cards = gsap.utils.toArray<HTMLElement>('[data-reveal="card"]', root);
      cards.forEach((el, idx) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: MOTION_TIMING.revealDuration,
          delay: (idx % 3) * 0.06,
          ease: MOTION_TIMING.revealEase,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="portfolio-app">
      {!loaderDone && <GlobalLoader assetsReady={loaded} onComplete={handleLoaderComplete} />}

      <a href="#projects" className="skip-link">
        Skip to Engineering Garage
      </a>

      <Navbar
        activeSection={activeSection}
        isPastHero={isPastHero}
        onNavigate={scrollToSection}
      />

      <main>
        {/* Section 01: Independent Fluid Helmet Transformation Hero */}
        <Hero pair={pair} isMobile={isMobile} onNavigate={scrollToSection} />

        {/* Dark F1 Telemetry Universe */}
        <div ref={sectionsRootRef} className="garage-universe">
          <ProjectsSection />
          <AcademicsSection />
          <ToolsSection />
          <MusicPlayer />
          <ContactSection />
        </div>
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}

export default App;

