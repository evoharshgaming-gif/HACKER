import { useEffect, useRef, useState } from 'react';

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

export const useIsMobile = () => useMediaQuery('(max-width: 767px)');
export const useIsTablet = () => useMediaQuery('(max-width: 1023px)');
export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

export const isTouchDevice = () =>
  typeof window !== 'undefined' && (window.matchMedia('(hover: none)').matches || 'ontouchstart' in window);

/** IntersectionObserver-based visibility (for pausing 3D & lazy mounting) */
export function useInView<T extends HTMLElement>(rootMargin = '120px', once = false) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin, once]);
  return { ref, inView };
}

/** Rough device performance tier: 2 high, 1 medium, 0 low */
export function usePerfTier(): 0 | 1 | 2 {
  const [tier] = useState<0 | 1 | 2>(() => {
    if (typeof window === 'undefined') return 2;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const cores = nav.hardwareConcurrency ?? 4;
    const mem = nav.deviceMemory ?? 4;
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return 0;
    if (cores <= 4 || mem <= 3) return mobile ? 0 : 1;
    if (mobile) return 1;
    return 2;
  });
  return tier;
}
