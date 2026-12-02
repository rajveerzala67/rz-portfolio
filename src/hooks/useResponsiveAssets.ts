import { useEffect, useState } from 'react';
import { PORTFOLIO, type PortraitAssetPair } from '../data/portfolio';

export interface ResponsiveAssetsState {
  isMobile: boolean;
  pair: PortraitAssetPair;
  loaded: boolean;
  error: string | null;
}

function detectMobilePortrait(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth <= 768 || (window.innerWidth < 1024 && window.innerHeight > window.innerWidth);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load portrait asset: ${src}`));
    img.src = src;
  });
}

export function useResponsiveAssets(): ResponsiveAssetsState {
  const [isMobile, setIsMobile] = useState<boolean>(detectMobilePortrait);
  const [loadedKey, setLoadedKey] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(detectMobilePortrait());
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const pair = isMobile ? PORTFOLIO.portraits.mobile : PORTFOLIO.portraits.desktop;
  const key = `${pair.human}|${pair.helmet}`;

  useEffect(() => {
    let cancelled = false;
    setError(null);

    Promise.all([loadImage(pair.human), loadImage(pair.helmet)])
      .then(() => {
        if (!cancelled) {
          setLoadedKey(key);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to preload portrait assets');
          setLoadedKey(key);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [key, pair.human, pair.helmet]);

  return {
    isMobile,
    pair,
    loaded: loadedKey === key,
    error,
  };
}

