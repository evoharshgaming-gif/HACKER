import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { isTouchDevice, usePrefersReducedMotion } from '../lib/hooks';

/** Premium two-part cursor: dot + trailing ring with contextual states (desktop only) */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (isTouchDevice() || reduced) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.38, ease: 'power3.out' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.38, ease: 'power3.out' });

    const move = (e: MouseEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest('[data-cursor], a, button, input, select, textarea, [role="button"]') as HTMLElement | null;
      ring.classList.remove('is-hover', 'is-view');
      if (!t) return;
      const kind = t.closest('[data-cursor]')?.getAttribute('data-cursor');
      if (kind === 'view') {
        ring.classList.add('is-view');
        ring.querySelector('span')!.textContent = 'View';
      } else {
        ring.classList.add('is-hover');
        ring.querySelector('span')!.textContent = '';
      }
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden>
        <span />
      </div>
    </>
  );
}
