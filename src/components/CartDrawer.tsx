import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useCart, cartTotals } from '../store/cart';
import { useUI } from '../store/ui';
import { getProduct } from '../data/products';
import { inr } from '../lib/format';
import { IconClose, IconMinus, IconPlus, IconTrash, IconArrow } from './bits';
import MiniBoxCanvas from '../three/MiniBox';

export default function CartDrawer() {
  const { cartOpen, setCartOpen } = useUI();
  const { items, setQty, remove } = useCart();
  const navigate = useNavigate();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const totals = cartTotals(items);

  // entrance animation + esc
  useEffect(() => {
    if (!cartOpen) return;
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(panelRef.current, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'power3.out' });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const freeShipTarget = 499;
  const progress = Math.min(1, (totals.subtotal - totals.discount) / freeShipTarget);

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
      />
      <aside
        ref={panelRef}
        className="absolute right-0 top-0 flex h-full w-[min(430px,100vw)] flex-col bg-cream shadow-lift"
      >
        <header className="flex items-center justify-between border-b border-ink/8 px-6 py-5">
          <h2 className="font-display text-xl font-bold">
            Your Cart{' '}
            <span className="text-sm font-semibold text-ink-soft">
              ({items.reduce((a, i) => a + i.qty, 0)} items)
            </span>
          </h2>
          <button
            onClick={() => setCartOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5"
            aria-label="Close cart"
            data-cursor="hover"
          >
            <IconClose />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <MiniBoxCanvas className="h-44 w-44" />
            <p className="font-display text-lg font-bold">Your stationery box is waiting.</p>
            <p className="text-sm font-medium text-ink-soft">
              Fill it with pens, notebooks and everything you love.
            </p>
            <button
              className="btn btn-primary mt-2"
              onClick={() => {
                setCartOpen(false);
                navigate('/shop');
              }}
            >
              <span className="sweep" />
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            {/* free shipping progress */}
            <div className="px-6 pt-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className={progress >= 1 ? 'text-green-700' : 'text-ink-soft'}>
                    {progress >= 1
                      ? 'You’ve unlocked FREE delivery!'
                      : `Add ${inr(freeShipTarget - (totals.subtotal - totals.discount))} more for free delivery`}
                </span>
                <span className="text-ink-soft">{Math.round(progress * 100)}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/8">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-gold transition-all duration-700"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>

            <ul className="mt-2 flex-1 overflow-y-auto px-6 py-4">
              {items.map((item) => {
                const p = getProduct(item.productId);
                if (!p) return null;
                return (
                  <li key={`${item.productId}-${item.color}`} className="mb-4 flex gap-3 rounded-2xl border border-ink/8 bg-paper p-3 shadow-soft">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      loading="lazy"
                      onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold">{p.name}</p>
                          <p className="text-[11px] font-semibold text-ink-soft">
                            {p.brand} · {item.color}
                          </p>
                        </div>
                        <button
                          onClick={() => remove(item.productId, item.color)}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink-soft transition-colors hover:bg-red-50 hover:text-red-600"
                          aria-label={`Remove ${p.name}`}
                        >
                          <IconTrash />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 rounded-full border border-ink/10 px-1 py-0.5">
                          <button
                            className="grid h-6 w-6 place-items-center rounded-full hover:bg-ink/5"
                            onClick={() => setQty(item.productId, item.color, item.qty - 1)}
                            aria-label="Decrease quantity"
                          >
                            <IconMinus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                          <button
                            className="grid h-6 w-6 place-items-center rounded-full hover:bg-ink/5"
                            onClick={() => setQty(item.productId, item.color, item.qty + 1)}
                            aria-label="Increase quantity"
                          >
                            <IconPlus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-display text-sm font-bold">{inr(p.price * item.qty)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-ink/8 bg-paper/60 px-6 py-4">
              <dl className="space-y-1.5 text-sm font-semibold">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd>{inr(totals.subtotal)}</dd>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-green-700">
                    <dt>Discount (10% above ₹999)</dt>
                    <dd>−{inr(totals.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Delivery</dt>
                  <dd>{totals.deliveryFee === 0 ? <span className="text-green-700">FREE</span> : inr(totals.deliveryFee)}</dd>
                </div>
                <div className="flex justify-between border-t border-ink/8 pt-2 font-display text-base font-bold">
                  <dt>Total</dt>
                  <dd>{inr(totals.total)}</dd>
                </div>
              </dl>
              <button
                className="btn btn-accent mt-4 w-full"
                onClick={() => {
                  setCartOpen(false);
                  navigate('/checkout');
                }}
              >
                <span className="sweep" />
                Checkout <IconArrow />
              </button>
              <button
                className="mt-2 w-full py-2 text-center text-xs font-bold text-ink-soft underline-offset-4 hover:underline"
                onClick={() => setCartOpen(false)}
              >
                Continue shopping
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
