import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useUI } from '../store/ui';
import { useCart } from '../store/cart';
import { inr, discountPct } from '../lib/format';
import { Stars, IconClose } from './bits';
import ProductViewer from '../three/ProductViewer';

/** Quick View modal — 360° 3D inspection without leaving the page */
export default function QuickView() {
  const { quickView: p, setQuickView } = useUI();
  const add = useCart((s) => s.add);
  const pushToast = useUI((s) => s.pushToast);
  const root = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!p) return;
    setColor(p.colors[0]?.name ?? '');
    gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo('[data-qv-card]', { y: 40, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out' });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setQuickView(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [p, setQuickView]);

  if (!p) return null;
  const pct = discountPct(p.price, p.mrp);
  const selectedHex = p.colors.find((c) => c.name === color)?.hex;

  return (
    <div ref={root} className="fixed inset-0 z-[85] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={`Quick view of ${p.name}`}>
      <div className="absolute inset-0 bg-ink/35 backdrop-blur-sm" onClick={() => setQuickView(null)} />
      <div
        data-qv-card
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl bg-cream shadow-lift md:grid-cols-2"
      >
        <button
          onClick={() => setQuickView(null)}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-paper/90 backdrop-blur transition-colors hover:bg-ink hover:text-cream"
          aria-label="Close quick view"
        >
          <IconClose />
        </button>

        <div className="relative aspect-square bg-gradient-to-br from-cream to-cream-deep md:aspect-auto md:min-h-[460px]">
          <ProductViewer kind={p.model} colorHex={selectedHex} fallbackImg={p.image} alt={p.name} className="h-full w-full" />
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ink/80 px-3 py-1.5 text-[10px] font-bold tracking-widest text-cream">
            360° VIEW — DRAG TO ROTATE
          </span>
        </div>

        <div className="flex flex-col gap-3 p-6 sm:p-8">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink-soft">{p.brand}</span>
          <h3 className="font-display text-2xl font-bold leading-tight">{p.name}</h3>
          <span className="flex items-center gap-2">
            <Stars rating={p.rating} />
            <span className="text-xs font-bold">{p.rating}</span>
            <span className="text-xs font-medium text-ink-soft">({p.reviewCount.toLocaleString('en-IN')} ratings)</span>
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold">{inr(p.price)}</span>
            {p.mrp && <span className="text-sm font-semibold text-ink-soft line-through">{inr(p.mrp)}</span>}
            {pct > 0 && <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-extrabold text-accent-deep">{pct}% off</span>}
          </div>
          <p className="line-clamp-3 text-sm font-medium leading-relaxed text-ink-soft">{p.description}</p>

          {p.colors.length > 1 && (
            <div className="mt-1">
              <p className="mb-2 text-xs font-bold text-ink-soft">
                Colour: <span className="text-ink">{color}</span>
              </p>
              <div className="flex gap-2">
                {p.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={`Colour ${c.name}`}
                    aria-pressed={color === c.name}
                    className={`h-8 w-8 rounded-full border-2 transition-all ${
                      color === c.name ? 'scale-110 border-ink' : 'border-ink/15 hover:border-ink/40'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-3 flex gap-3">
            <button
              className="btn btn-accent flex-1"
              onClick={() => {
                add(p, color);
                pushToast({ title: 'Added to Cart', body: `${p.name} · ${color}`, action: { label: 'View Cart', onClick: () => useUI.getState().setCartOpen(true) } });
                useUI.getState().pulseCart();
                setQuickView(null);
              }}
            >
              <span className="sweep" />
              Add to Cart
            </button>
            <button
              className="btn btn-ghost flex-1"
              onClick={() => {
                setQuickView(null);
                navigate(`/product/${p.id}`);
              }}
            >
              Full Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
