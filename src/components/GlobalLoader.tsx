import { useEffect, useState } from 'react';
import { MOTION_TIMING, prefersReducedMotion } from '../utils/animationConfig';

interface GlobalLoaderProps {
  assetsReady: boolean;
  onComplete: () => void;
  title?: string;
  subtitle?: string;
}

export function GlobalLoader({
  assetsReady,
  onComplete,
  title = 'PREPARING YOUR EXPERIENCE',
  subtitle = 'LIGHTS OUT AND AWAY WE GO.',
}: GlobalLoaderProps) {
  const [litCount, setLitCount] = useState(0);
  const [lightsOut, setLightsOut] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      if (!assetsReady) return;
      setLitCount(5);
      const t = window.setTimeout(() => {
        setLightsOut(true);
        setExiting(true);
        window.setTimeout(onComplete, 200);
      }, 120);
      return () => window.clearTimeout(t);
    }

    const timers: number[] = [];
    for (let i = 1; i <= 5; i++) {
      timers.push(
        window.setTimeout(() => {
          setLitCount(i);
        }, i * MOTION_TIMING.loaderStepMs)
      );
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [assetsReady, onComplete]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (litCount < 5 || !assetsReady) return;

    const holdTimer = window.setTimeout(() => {
      setLightsOut(true);
      const exitTimer = window.setTimeout(() => {
        setExiting(true);
        const doneTimer = window.setTimeout(onComplete, MOTION_TIMING.loaderExitMs);
        return () => window.clearTimeout(doneTimer);
      }, 240);
      return () => window.clearTimeout(exitTimer);
    }, MOTION_TIMING.loaderHoldMs);

    return () => window.clearTimeout(holdTimer);
  }, [litCount, assetsReady, onComplete]);

  // Safety guard so slow connections never trap the user on the loader
  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => {
      setLitCount(5);
      setLightsOut(true);
      setExiting(true);
      window.setTimeout(onComplete, 350);
    }, 3200);
    return () => window.clearTimeout(fallbackTimer);
  }, [onComplete]);

  return (
    <div
      className={`f1-loader ${exiting ? 'f1-loader--exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={lightsOut ? subtitle : title}
    >
      <div className="f1-loader__grid-bg" aria-hidden="true" />
      <div className="f1-loader__content">
        <div className="f1-loader__eyebrow">
          <span className="f1-loader__tag">RACE CONTROL // TELEMETRY INIT</span>
          <span className="f1-loader__seq">{lightsOut ? 'GO' : `0${litCount}/05`}</span>
        </div>

        <div className="f1-gantry" aria-hidden="true">
          <div className="f1-gantry__rail" />
          <div className="f1-gantry__pods">
            {[1, 2, 3, 4, 5].map((index) => {
              const isActive = !lightsOut && litCount >= index;
              return (
                <div key={index} className="f1-gantry__pod">
                  <span className="f1-gantry__lamp f1-gantry__lamp--dim" />
                  <span
                    className={`f1-gantry__lamp ${isActive ? 'f1-gantry__lamp--on' : ''}`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <p className="f1-loader__title">{title}</p>
        <p className={`f1-loader__subtitle ${lightsOut ? 'f1-loader__subtitle--go' : ''}`}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}

