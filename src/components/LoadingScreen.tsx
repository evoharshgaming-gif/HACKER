import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useUI } from '../store/ui';

/** Cinematic entry: counts up, sharpens, zooms, dissolves into the 3D hero */
export default function LoadingScreen() {
  const setAppReady = useUI((s) => s.setAppReady);
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const counter = { v: 0 };
    const fontsReady = 'fonts' in document ? document.fonts.ready : Promise.resolve();
    const windowReady = new Promise<void>((res) => {
      if (document.readyState === 'complete') res();
      else window.addEventListener('load', () => res(), { once: true });
    });

    const tween = gsap.to(counter, {
      v: 100,
      duration: 1.9,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(counter.v);
        if (pctRef.current) pctRef.current.textContent = `${v}%`;
        if (barRef.current) barRef.current.style.transform = `scaleX(${counter.v / 100})`;
      },
    });

    Promise.all([fontsReady, Promise.race([windowReady, new Promise((r) => setTimeout(r, 2200))])]).then(() => {
      tween.eventCallback('onComplete', () => {
        const tl = gsap.timeline({
          onComplete: () => {
            setAppReady();
            setGone(true);
          },
        });
        tl.to(logoRef.current, { scale: 1.1, duration: 0.6, ease: 'power2.out' }, 0)
          .to(root.current, { '--glow': 1, duration: 0.5 }, 0)
          .to(root.current, { opacity: 0, scale: 1.08, filter: 'blur(10px)', duration: 0.8, ease: 'power2.inOut' }, 0.3);
      });
      if (tween.progress() === 1) tween.eventCallback('onComplete')?.call(tween) as unknown;
      else tween.play();
    });

    return () => {
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream/70 backdrop-blur-2xl"
      role="status"
      aria-label="Loading Sharma Stationery"
    >
      <div ref={logoRef} className="flex flex-col items-center gap-6 px-6 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-ink shadow-lift">
          <span className="font-display text-3xl font-bold text-cream">S.</span>
        </div>
        <div>
          <h1 className="shimmer-text font-display text-3xl font-bold tracking-[0.14em] sm:text-5xl">
            SHARMA STATIONERY
          </h1>
          <p className="mt-3 text-[11px] font-bold tracking-[0.4em] text-ink-soft sm:text-xs">
            EVERYTHING YOU NEED. BEST QUALITY.
          </p>
        </div>
        <div className="mt-4 flex w-56 flex-col items-center gap-3 sm:w-72">
          <span className="font-display text-sm font-bold tabular-nums text-ink" ref={pctRef}>
            0%
          </span>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-ink/10">
            <div ref={barRef} className="h-full w-full origin-left scale-x-0 rounded-full bg-accent" />
          </div>
          <span className="text-xs font-semibold text-ink-soft">Preparing your stationery…</span>
        </div>
      </div>
    </div>
  );
}
