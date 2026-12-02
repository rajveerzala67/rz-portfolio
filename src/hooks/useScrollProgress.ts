import { useEffect, useRef, useState, type RefObject } from 'react';
import { prefersReducedMotion } from '../utils/animationConfig';

/**
 * Independent scroll-progress controller dedicated solely to the homepage
 * human-to-helmet transformation. Isolated from global ScrollTrigger timelines
 * so section animations below never interfere with the morph.
 */
export function useScrollProgress(containerRef: RefObject<HTMLElement | null>): {
  progress: number;
  smoothedProgress: number;
} {
  const [progress, setProgress] = useState(0);
  const [smoothedProgress, setSmoothedProgress] = useState(0);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();

    const computeProgress = () => {
      const el = containerRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      return raw;
    };

    const tick = () => {
      const target = targetRef.current;
      if (reduced) {
        currentRef.current = target;
        setSmoothedProgress(target);
        rafRef.current = null;
        return;
      }

      const diff = target - currentRef.current;
      if (Math.abs(diff) < 0.0005) {
        currentRef.current = target;
        setSmoothedProgress(target);
        rafRef.current = null;
        return;
      }

      currentRef.current += diff * 0.16;
      setSmoothedProgress(currentRef.current);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const onScrollOrResize = () => {
      const next = computeProgress();
      targetRef.current = next;
      setProgress(next);
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    onScrollOrResize();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [containerRef]);

  return { progress, smoothedProgress };
}

