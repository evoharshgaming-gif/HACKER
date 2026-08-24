import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useUI, cartAnchor, type Fly, type Toast } from '../store/ui';

/** Global portal layer: fly-to-cart animations + toast notifications */
export default function FlyLayer() {
  const flies = useUI((s) => s.flies);
  const toasts = useUI((s) => s.toasts);
  return (
    <>
      {flies.map((f) => (
        <FlyImage key={f.id} fly={f} />
      ))}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[95] flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4">
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} />
        ))}
      </div>
    </>
  );
}

function FlyImage({ fly }: { fly: Fly }) {
  const ref = useRef<HTMLImageElement>(null);
  const removeFly = useUI((s) => s.removeFly);
  const pulseCart = useUI((s) => s.pulseCart);

  useEffect(() => {
    const el = ref.current;
    const anchor = cartAnchor.el;
    if (!el) return;
    if (!anchor) {
      removeFly(fly.id);
      return;
    }
    const target = anchor.getBoundingClientRect();
    const tx = target.left + target.width / 2;
    const ty = target.top + target.height / 2;

    gsap.fromTo(
      el,
      { x: fly.from.x, y: fly.from.y, scale: 1, opacity: 1, rotate: 0 },
      {
        x: tx,
        y: ty,
        scale: 0.08,
        rotate: 25,
        opacity: 0.85,
        duration: 0.75,
        ease: 'power2.in',
        onComplete: () => {
          removeFly(fly.id);
          pulseCart();
        },
      },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <img
      ref={ref}
      src={fly.src}
      alt=""
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[96] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-ink/10 object-cover shadow-lift"
      style={{ width: Math.min(72, fly.from.w), height: Math.min(72, fly.from.h) }}
    />
  );
}

function ToastCard({ toast }: { toast: Toast }) {
  const ref = useRef<HTMLDivElement>(null);
  const dismissToast = useUI((s) => s.dismissToast);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current, { y: 24, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' });
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      className="glass pointer-events-auto flex w-full items-center gap-3 rounded-2xl px-4 py-3 shadow-lift"
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-4 w-4" aria-hidden>
          <path d="m4.5 12.5 5 5 10-11" />
        </svg>
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold leading-tight">{toast.title}</p>
        {toast.body && <p className="truncate text-xs font-medium text-ink-soft">{toast.body}</p>}
      </div>
      {toast.action && (
        <button
          onClick={() => {
            toast.action!.onClick();
            dismissToast(toast.id);
          }}
          className="shrink-0 rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-cream transition-colors hover:bg-accent"
        >
          {toast.action.label}
        </button>
      )}
    </div>
  );
}
