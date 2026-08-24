import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCart, type Order } from '../store/cart';
import { inr, formatDate, addDays } from '../lib/format';
import { IconTruck, IconCheck, IconArrow } from '../components/bits';

const STEPS = [
  { id: 'placed', label: 'Order Placed', desc: 'We received your order' },
  { id: 'confirmed', label: 'Order Confirmed', desc: 'Payment verified & confirmed' },
  { id: 'packed', label: 'Packed', desc: 'Sealed in a Sharma box' },
  { id: 'shipped', label: 'Shipped', desc: 'Handed to delivery partner' },
  { id: 'out', label: 'Out for Delivery', desc: 'Van is on the way' },
  { id: 'delivered', label: 'Delivered', desc: 'Enjoy your stationery!' },
];

/** demo acceleration: minutes after placing when each step completes */
const STEP_MINUTES = [0, 2, 8, 20, 45, 60 * 24 * 2.5];

function stepIndexFor(order: Order, now: number) {
  const elapsedMin = (now - order.placedAt) / 60000;
  // express demo compresses the journey so visitors see progress immediately
  const speed = order.delivery === 'express' ? 1 : 4;
  let idx = 0;
  STEP_MINUTES.forEach((m, i) => {
    if (elapsedMin >= m * speed) idx = i;
  });
  return Math.min(idx, STEPS.length - 1);
}

export default function TrackOrder() {
  const { orderId } = useParams();
  const orders = useCart((s) => s.orders);
  const lastOrderId = useCart((s) => s.lastOrderId);
  const [manualId, setManualId] = useState('');
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(t);
  }, []);

  const navigate = useNavigate();
  const order = useMemo(() => {
    const id = orderId || lastOrderId;
    return orders.find((o) => o.id === id) ?? orders[0] ?? null;
  }, [orders, orderId, lastOrderId]);

  const current = order ? stepIndexFor(order, now) : 2; // demo falls back to "Packed"
  const progressPct = (current / (STEPS.length - 1)) * 100;
  const eta = order ? addDays(order.placedAt, order.delivery === 'express' ? 1 : 3) : addDays(Date.now(), 3);

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <header>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-accent-deep">Live tracking</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Track Your Order</h1>
        {order && (
          <p className="mt-3 text-sm font-semibold text-ink-soft">
            Order <span className="font-bold text-ink">#{order.id}</span> · placed {formatDate(order.placedAt)} ·{' '}
            <span className="text-green-700">arriving {formatDate(eta)}</span>
          </p>
        )}
      </header>

      {/* order picker */}
      {!orderId && (
        <form
          className="mt-6 flex max-w-md gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (manualId.trim()) navigate(`/track/${manualId.trim().toUpperCase()}`, { replace: true });
          }}
        >
          <input
            value={manualId}
            onChange={(e) => setManualId(e.target.value)}
            placeholder="Enter order number, e.g. SS483920"
            aria-label="Order number"
            className="w-full rounded-full border border-ink/12 bg-paper px-5 py-3 text-sm font-bold outline-none focus:border-accent"
          />
          <button className="btn btn-primary shrink-0 !py-3" data-cursor="hover">
            <span className="sweep" /> Track
          </button>
        </form>
      )}
      {!orderId && orders.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {orders.slice(0, 4).map((o) => (
            <Link
              key={o.id}
              to={`/track/${o.id}`}
              className="rounded-full border border-ink/12 bg-paper px-4 py-2 text-xs font-bold transition-colors hover:border-accent hover:text-accent-deep"
            >
              #{o.id} · {inr(o.total)}
            </Link>
          ))}
        </div>
      )}

      {/* animated progress with van */}
      <section aria-label="Delivery progress" className="mt-10 rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft sm:p-8">
        <div className="relative pt-10">
          {/* the van rides along the progress bar */}
          <div
            className="absolute -top-0.5 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-white shadow-lift transition-all duration-1000 ease-out"
            style={{ left: `calc(${Math.max(4, progressPct)}% )` }}
            aria-hidden
          >
            <IconTruck className="h-5 w-5" />
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ink/8">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent via-accent to-gold transition-all duration-1000 ease-out"
              style={{ width: `${Math.max(4, progressPct)}%` }}
            />
          </div>
        </div>

        <ol className="mt-8 space-y-0">
          {STEPS.map((s, i) => {
            const done = i < current;
            const active = i === current;
            return (
              <li key={s.id} className="relative flex gap-4 pb-7 last:pb-0">
                {/* connector */}
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden
                    className={`absolute left-[13px] top-8 h-[calc(100%-20px)] w-[2px] ${i < current ? 'bg-accent' : 'bg-ink/10'}`}
                  />
                )}
                <span
                  className={`z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-all duration-500 ${
                    done
                      ? 'border-accent bg-accent text-white'
                      : active
                        ? 'border-accent bg-cream text-accent'
                        : 'border-ink/15 bg-cream text-transparent'
                  }`}
                >
                  {done || active ? <IconCheck className={`h-3.5 w-3.5 ${active ? 'animate-pulse' : ''}`} /> : <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />}
                </span>
                <div className="flex flex-1 flex-wrap items-baseline justify-between gap-1">
                  <div>
                    <p className={`font-display text-base font-bold ${active ? 'text-accent-deep' : done ? 'text-ink' : 'text-ink/40'}`}>
                      {s.label}
                    </p>
                    <p className={`text-xs font-semibold ${active || done ? 'text-ink-soft' : 'text-ink/30'}`}>{s.desc}</p>
                  </div>
                  {active && (
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-accent-deep">
                      Current status
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* order summary + actions */}
      {order ? (
        <section className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft">
            <h2 className="font-display text-base font-bold">Package contents</h2>
            <ul className="mt-3 space-y-2.5">
              {order.items.map((i) => (
                <li key={i.productId} className="flex items-center gap-3">
                  <img src={i.image} alt="" className="h-9 w-9 rounded-lg bg-cream-deep object-cover" onError={(e) => ((e.target as HTMLImageElement).style.visibility = 'hidden')} />
                  <p className="min-w-0 flex-1 truncate text-xs font-bold">{i.name}</p>
                  <span className="text-[11px] font-semibold text-ink-soft">× {i.qty}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft">
            <h2 className="font-display text-base font-bold">Delivering to</h2>
            <p className="mt-3 text-sm font-bold">{order.address.name}</p>
            <p className="text-xs font-semibold leading-relaxed text-ink-soft">
              {order.address.house}, {order.address.street}, {order.address.city} {order.address.pin}
            </p>
            <Link to="/order-placed" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent-deep underline-offset-4 hover:underline">
              View full order details <IconArrow className="h-3 w-3" />
            </Link>
          </div>
        </section>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-ink/20 p-8 text-center">
          <p className="font-display text-xl font-bold">Showing a demo timeline</p>
          <p className="mx-auto mt-2 max-w-sm text-sm font-medium text-ink-soft">
            This is an example of how tracking looks. Place an order to see your own parcel move in real time.
          </p>
          <Link to="/shop" className="btn btn-primary mt-6">
            <span className="sweep" /> Shop stationery
          </Link>
        </div>
      )}

      <p className="mt-6 text-center text-[11px] font-semibold text-ink-soft">
        Demo accelerates delivery for illustration — real timelines appear with real orders.
      </p>
    </main>
  );
}
