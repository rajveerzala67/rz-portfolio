export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const MOTION_TIMING = {
  loaderStepMs: 170,
  loaderHoldMs: 260,
  loaderExitMs: 520,
  revealDuration: 0.75,
  revealEase: 'power3.out',
} as const;

