import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { useCart } from '../store/cart';
import { inr, formatDate, addDays } from '../lib/format';
import DeliveryCanvas from '../three/DeliveryScene';
import { IconArrow, IconTruck } from '../components/bits';

export default function OrderPlaced() {
  const [params] = useSearchParams();
  const orders = useCart((s) => s.orders);
  const lastOrderId = useCart((s) => s.lastOrderId);
  const orderId = params.get('order') || lastOrderId;
  const order = useMemo(
    () => orders.find((o) => o.id === orderId) ?? orders[0] ?? null,
    [orders, orderId],
  );
  const checkRef = useRef<SVGPathElement>(null);
  const [confetti, setConfetti] = useState<{ id: number; x: number; c: string; d: number; r: number }[]>([]);

  useEffect(() => {
    // draw the success check
    if (checkRef.current) {
      const len = checkRef.current.getTotalLength();
      gsap.fromTo(
        checkRef.current,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.7, delay: 0.35, ease: 'power2.inOut' },
      );
      gsap.fromTo('[data-op-item]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' });
    }
    // gentle paper confetti (stationery colours, not obnoxious)
    const colors = ['#e25822', '#c9a227', '#0f766e', '#1d4ed8', '#dc2626'];
    setConfetti(
      Array.from({ length: 26 }, (_, id) => ({
        id,
        x: Math.random() * 100,
        c: colors[id % colors.length],
        d: 3.5 + Math.random() * 3,
        r: Math.random() * 360,
      })),
    );
    const t = setTimeout(() => setConfetti([]), 6500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const eta = order ? addDays(order.placedAt, order.delivery === 'express' ? 1 : 3) : addDays(Date.now(), 3);

  if (!order) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-3xl font-bold">No recent order found</h1>
        <p className="mt-3 text-sm font-medium text-ink-soft">Place an order first — the celebration comes right after.</p>
        <Link to="/shop" className="btn btn-primary mt-8">
          <span className="sweep" /> Go shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="relative mx-auto min-h-screen max-w-7xl overflow-x-clip px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      {/* paper confetti */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
        {confetti.map((c) => (
          <span
            key={c.id}
            className="absolute top-[-20px] block h-2.5 w-1.5 rounded-[2px]"
            style={{
              left: `${c.x}%`,
              backgroundColor: c.c,
              transform: `rotate(${c.r}deg)`,
              animation: `confetti-fall ${c.d}s ease-in forwards`,
              animationDelay: `${(c.id % 10) * 0.14}s`,
            }}
          />
        ))}
        <style>{`@keyframes confetti-fall { to { transform: translateY(110vh) rotate(540deg); opacity: 0.6; } }`}</style>
      </div>

      {/* header row */}
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div data-op-item className="flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-green-600 text-white shadow-lift">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path ref={checkRef} d="m4.5 12.5 5 5 10-11" />
            </svg>
          </span>
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Order Placed Successfully!</h1>
            <p className="mt-1.5 text-sm font-semibold text-ink-soft">
              Thank you for shopping with Sharma Stationery.
            </p>
          </div>
        </div>
        <div data-op-item className="flex flex-wrap gap-2.5">
          <Link to={`/track/${order.id}`} className="btn btn-primary !px-5 !py-2.5 text-sm" data-cursor="hover">
            <span className="sweep" /> Track Order <IconTruck className="h-4 w-4" />
          </Link>
          <a href="#order-details" className="btn btn-ghost !px-5 !py-2.5 text-sm" data-cursor="hover">
            View Order Details
          </a>
          <Link to="/shop" className="btn btn-ghost !px-5 !py-2.5 text-sm" data-cursor="hover">
            Continue Shopping <IconArrow />
          </Link>
        </div>
      </div>

      {/* delivery scene */}
      <div data-op-item className="relative mt-8 h-[300px] overflow-hidden rounded-[2rem] border border-ink/8 bg-gradient-to-b from-cream to-cream-deep shadow-soft sm:h-[420px]">
        <DeliveryCanvas />
        <div className="absolute left-4 top-4 rounded-full bg-ink/85 px-4 py-2 text-[11px] font-bold tracking-widest text-cream backdrop-blur">
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400 align-middle" />
          YOUR SHARMA PARCEL IS ON ITS WAY
        </div>
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-paper/85 px-4 py-1.5 text-[10px] font-bold tracking-widest text-ink-soft backdrop-blur">
          ESTIMATED DELIVERY · {formatDate(eta).toUpperCase()}
        </p>
      </div>

      {/* details */}
      <section id="order-details" data-op-item className="mt-8 scroll-mt-24">
        <div className="grid gap-5 lg:grid-cols-3">
          {/* summary card */}
          <div className="rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft lg:col-span-2">
            <h2 className="font-display text-lg font-bold">Order Details</h2>
            <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm font-semibold sm:grid-cols-2">
              <div className="flex justify-between gap-4 border-b border-ink/8 pb-2.5">
                <dt className="text-ink-soft">Order number</dt>
                <dd className="font-display font-bold text-accent-deep">#{order.id}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-ink/8 pb-2.5">
                <dt className="text-ink-soft">Placed on</dt>
                <dd>{formatDate(order.placedAt)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-ink/8 pb-2.5">
                <dt className="text-ink-soft">Estimated delivery</dt>
                <dd className="font-bold text-green-700">{formatDate(eta)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-ink/8 pb-2.5">
                <dt className="text-ink-soft">Payment method</dt>
                <dd>{order.payment}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-ink/8 pb-2.5">
                <dt className="text-ink-soft">Delivery speed</dt>
                <dd className="capitalize">{order.delivery}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-ink/8 pb-2.5">
                <dt className="text-ink-soft">Total amount</dt>
                <dd className="font-display font-bold">{inr(order.total)}</dd>
              </div>
            </dl>

            <h3 className="mt-6 font-display text-base font-bold">Items ({order.items.reduce((a, i) => a + i.qty, 0)})</h3>
            <ul className="mt-3 space-y-3">
              {order.items.map((i) => (
                <li key={i.productId} className="flex items-center gap-3">
                  <img src={i.image} alt="" className="h-11 w-11 rounded-lg bg-cream-deep object-cover" onError={(e) => ((e.target as HTMLImageElement).style.visibility = 'hidden')} />
                  <p className="min-w-0 flex-1 truncate text-sm font-bold">{i.name}</p>
                  <span className="text-xs font-semibold text-ink-soft">× {i.qty}</span>
                  <span className="text-sm font-bold">{inr(i.price * i.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-1.5 border-t border-ink/8 pt-4 text-sm font-semibold">
              <div className="flex justify-between"><dt className="text-ink-soft">Subtotal</dt><dd>{inr(order.subtotal)}</dd></div>
              {order.discount > 0 && <div className="flex justify-between text-green-700"><dt>Discount</dt><dd>−{inr(order.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-ink-soft">Delivery</dt><dd>{order.deliveryFee === 0 ? 'FREE' : inr(order.deliveryFee)}</dd></div>
              <div className="flex justify-between border-t border-ink/8 pt-2 font-display text-base font-bold"><dt>Total paid</dt><dd>{inr(order.total)}</dd></div>
            </dl>
          </div>

          {/* address card */}
          <div className="space-y-5">
            <div className="rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft">
              <h2 className="font-display text-lg font-bold">Delivering to</h2>
              <address className="mt-3 space-y-1 text-sm font-semibold not-italic leading-relaxed">
                <p className="font-display font-bold">{order.address.name}</p>
                <p>{order.address.house}, {order.address.street}</p>
                <p>{order.address.city}, {order.address.state} — {order.address.pin}</p>
                <p className="pt-1 text-ink-soft">Phone: {order.address.phone}</p>
              </address>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-cream shadow-soft">
              <p className="font-display text-base font-bold">Need help with this order?</p>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-cream/65">
                Call us at <a className="text-accent" href="tel:+919876543210">+91 98765 43210</a> or WhatsApp anytime
                between 9 AM and 9 PM.
              </p>
              <Link to={`/track/${order.id}`} className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-accent-deep" data-cursor="hover">
                Track this order <IconArrow className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
