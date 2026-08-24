import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useCart, cartTotals, type Address, type Order } from '../store/cart';
import { useUI } from '../store/ui';
import { inr } from '../lib/format';
import BoxCanvas from '../three/BoxScene';
import CinematicCanvas from '../three/Cinematic';
import { IconShield, IconTruck } from '../components/bits';

const FIELD_LABELS: (keyof Address)[] = ['name', 'phone', 'house', 'street', 'city', 'state', 'pin'];

export default function Checkout() {
  const { items, placeOrder } = useCart();
  const navigate = useNavigate();
  const { pushToast } = useUI();

  const [address, setAddress] = useState<Address>({ name: '', phone: '', house: '', street: '', city: '', state: '', pin: '' });
  const [delivery, setDelivery] = useState<'standard' | 'express'>('standard');
  const [payment, setPayment] = useState<string>('');
  const [upi, setUpi] = useState('');
  const [placing, setPlacing] = useState(false);
  const [caption, setCaption] = useState('Packing your stationery…');
  const orderRef = useRef<Order | null>(null);
  const progressRef = useRef(0);
  const btnRef = useRef<HTMLButtonElement>(null);

  const totals = useMemo(() => cartTotals(items, delivery), [items, delivery]);

  /* progress drives the 3D box lid */
  useEffect(() => {
    const filledFields = FIELD_LABELS.filter((f) => address[f].trim().length > 2).length;
    let score = filledFields / FIELD_LABELS.length;
    score = score * 0.7 + (delivery ? 0.12 : 0) + (payment ? 0.18 : 0);
    progressRef.current = Math.min(1, score);
  }, [address, delivery, payment]);

  const set =
    (key: keyof Address) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setAddress((a) => ({ ...a, [key]: e.target.value }));
    };

  const valid =
    items.length > 0 &&
    address.name.trim().length > 2 &&
    /^[6-9]\d{9}$/.test(address.phone) &&
    address.house.trim().length > 1 &&
    address.street.trim().length > 2 &&
    address.city.trim().length > 1 &&
    address.state.trim().length > 1 &&
    /^\d{6}$/.test(address.pin) &&
    payment !== '' &&
    (payment !== 'upi' || /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upi));

  const place = () => {
    if (!valid) {
      pushToast({ title: 'Almost there', body: 'Please complete the highlighted details to place your order.' });
      if (btnRef.current) {
        gsap.fromTo(btnRef.current, { x: 0 }, { x: 8, duration: 0.07, repeat: 5, yoyo: true, ease: 'power1.inOut', clearProps: 'x' });
      }
      return;
    }
    const order = placeOrder({ address, delivery, payment: payment === 'cod' ? 'Cash on Delivery' : payment === 'upi' ? `UPI (${upi})` : payment === 'card' ? 'Card' : 'Net Banking' });
    orderRef.current = order;
    setPlacing(true);
  };

  /* empty cart state */
  if (!placing && items.length === 0) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-3 max-w-sm text-sm font-medium text-ink-soft">
          Add some beautiful stationery before heading to checkout — your parcel is waiting to be packed.
        </p>
        <Link to="/shop" className="btn btn-primary mt-8">
          <span className="sweep" /> Continue shopping
        </Link>
      </main>
    );
  }

  /* cinematic place-order overlay */
  if (placing) {
    return (
      <div className="fixed inset-0 z-[90] flex flex-col bg-cream">
        <div className="relative flex-1">
          <CinematicCanvas
            onCaption={setCaption}
            onDone={() => navigate(`/order-placed?order=${orderRef.current?.id ?? ''}`, { replace: true })}
          />
          {/* hard fallback in case WebGL fails silently */}
          <FallbackNavigate orderId={orderRef.current?.id ?? ''} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-10 flex flex-col items-center gap-2 text-center">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-accent-deep">Sharma Stationery</p>
          <p className="font-display text-2xl font-bold" aria-live="polite">{caption}</p>
          <p className="text-xs font-semibold text-ink-soft">Order #{orderRef.current?.id}</p>
        </div>
      </div>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <header className="mb-10">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-accent-deep">Secure checkout</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Complete Your Order</h1>
        <p className="mt-3 flex items-center gap-2 text-xs font-bold text-ink-soft">
          <IconShield className="h-4 w-4 text-green-700" /> 256-bit encrypted · Cash on Delivery available across India
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1fr_420px]">
        {/* ------------------------------ left: form ------------------------------ */}
        <div className="space-y-8">
          {/* address */}
          <section aria-labelledby="addr-h" className="rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft sm:p-8">
            <h2 id="addr-h" className="flex items-center gap-3 font-display text-xl font-bold">
              <Step n={1} /> Delivery Address
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name" value={address.name} onChange={set('name')} autoComplete="name" placeholder="Aarav Sharma" className="sm:col-span-2" invalid={address.name.length > 0 && address.name.trim().length <= 2} />
              <Field label="Phone number" value={address.phone} onChange={(e) => setAddress((a) => ({ ...a, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))} autoComplete="tel" inputMode="numeric" placeholder="98765 43210" invalid={address.phone.length > 0 && !/^[6-9]\d{9}$/.test(address.phone)} hint="10-digit mobile" />
              <Field label="PIN code" value={address.pin} onChange={(e) => setAddress((a) => ({ ...a, pin: e.target.value.replace(/\D/g, '').slice(0, 6) }))} autoComplete="postal-code" inputMode="numeric" placeholder="411030" invalid={address.pin.length > 0 && !/^\d{6}$/.test(address.pin)} hint="6 digits" />
              <Field label="House / Flat / Building" value={address.house} onChange={set('house')} autoComplete="address-line1" placeholder="Flat 4B, Shanti Heights" />
              <Field label="Street / Area" value={address.street} onChange={set('street')} autoComplete="address-line2" placeholder="Laxmi Road, Near Stationery Market" />
              <Field label="City" value={address.city} onChange={set('city')} autoComplete="address-level2" placeholder="Pune" />
              <Field label="State" value={address.state} onChange={set('state')} autoComplete="address-level1" placeholder="Maharashtra" />
            </div>
          </section>

          {/* delivery */}
          <section aria-labelledby="del-h" className="rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft sm:p-8">
            <h2 id="del-h" className="flex items-center gap-3 font-display text-xl font-bold">
              <Step n={2} /> Delivery
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <RadioCard
                name="delivery"
                checked={delivery === 'standard'}
                onChange={() => setDelivery('standard')}
                title="Standard Delivery"
                desc="3–4 days"
                price={totals.subtotal - totals.discount >= 499 ? 'FREE' : '₹40'}
              />
              <RadioCard
                name="delivery"
                checked={delivery === 'express'}
                onChange={() => setDelivery('express')}
                title="Express Delivery"
                desc="By tomorrow, 9 PM"
                price="₹99"
              />
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-ink-soft">
              <IconTruck className="h-4 w-4 text-accent-deep" /> Same-day delivery available within Pune on orders before 4 PM.
            </p>
          </section>

          {/* payment */}
          <section aria-labelledby="pay-h" className="rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft sm:p-8">
            <h2 id="pay-h" className="flex items-center gap-3 font-display text-xl font-bold">
              <Step n={3} /> Payment
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <RadioCard name="payment" checked={payment === 'upi'} onChange={() => setPayment('upi')} title="UPI" desc="GPay · PhonePe · Paytm" price="Recommended" />
              <RadioCard name="payment" checked={payment === 'card'} onChange={() => setPayment('card')} title="Credit / Debit Card" desc="Visa · Mastercard · RuPay" price="Secure" />
              <RadioCard name="payment" checked={payment === 'netbanking'} onChange={() => setPayment('netbanking')} title="Net Banking" desc="All major Indian banks" price="" />
              <RadioCard name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} title="Cash on Delivery" desc="Pay when it arrives" price="₹0 fee" />
            </div>
            {payment === 'upi' && (
              <div className="mt-4">
                <Field label="UPI ID" value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="yourname@upi" invalid={upi.length > 0 && !/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upi)} hint="Format: name@bank" />
              </div>
            )}
            {payment === 'card' && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Card number" value="" onChange={() => {}} placeholder="•••• •••• ••••" />
                <Field label="Name on card" value="" onChange={() => {}} placeholder="As printed" />
              </div>
            )}
            <p className="mt-4 text-[11px] font-semibold leading-relaxed text-ink-soft">
              Demo storefront — no real payment is processed. Order details stay in your browser.
            </p>
          </section>
        </div>

        {/* ------------------------------ right: 3D + summary ------------------------------ */}
        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="relative h-[280px] overflow-hidden rounded-3xl border border-ink/8 bg-gradient-to-b from-cream to-cream-deep shadow-soft sm:h-[320px]">
            <BoxCanvas progress={progressRef} active />
            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/80 px-3 py-1 text-[10px] font-bold tracking-widest text-cream">
              YOUR PARCEL · SEALS AS YOU COMPLETE THE FORM
            </p>
          </div>

          <section aria-label="Order summary" className="rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold">Order Summary</h2>
            <ul className="mt-4 max-h-44 space-y-3 overflow-y-auto pr-1">
              {items.map((i) => {
                const p = items2Product(i.productId);
                if (!p) return null;
                return (
                  <li key={`${i.productId}-${i.color}`} className="flex items-center gap-3">
                    <img src={p.image} alt="" className="h-11 w-11 rounded-lg bg-cream-deep object-cover" onError={(e) => ((e.target as HTMLImageElement).style.visibility = 'hidden')} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold">{p.name}</p>
                      <p className="text-[10px] font-semibold text-ink-soft">Qty {i.qty}</p>
                    </div>
                    <span className="text-xs font-bold">{inr(p.price * i.qty)}</span>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-5 space-y-2 border-t border-ink/8 pt-4 text-sm font-semibold">
              <div className="flex justify-between"><dt className="text-ink-soft">Subtotal</dt><dd>{inr(totals.subtotal)}</dd></div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-green-700"><dt>Festive discount (10%)</dt><dd>−{inr(totals.discount)}</dd></div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink-soft">Delivery</dt>
                <dd>{totals.deliveryFee === 0 ? <span className="text-green-700">FREE</span> : inr(totals.deliveryFee)}</dd>
              </div>
              <div className="flex justify-between border-t border-ink/8 pt-3 font-display text-lg font-bold">
                <dt>Total</dt>
                <dd>{inr(totals.total)}</dd>
              </div>
            </dl>
            <button ref={btnRef} className="btn btn-accent mt-5 w-full !py-4 text-base" onClick={place} data-cursor="hover">
              <span className="sweep" />
              Place Order · {inr(totals.total)}
            </button>
            <p className="mt-3 text-center text-[11px] font-semibold text-ink-soft">
              By placing this order you agree to our <Link to="/policies#terms" className="underline">terms</Link>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

/** hard-timeout navigate in case the 3D cinematic cannot run */
function FallbackNavigate({ orderId }: { orderId: string }) {
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => navigate(`/order-placed?order=${orderId}`, { replace: true }), 6500);
    return () => clearTimeout(t);
  }, [navigate, orderId]);
  return null;
}

function items2Product(id: string) {
  // local tiny helper to avoid circular imports at module top
  // (PRODUCTS is static)
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return PRODUCTS_LOOKUP.get(id);
}

import { PRODUCTS } from '../data/products';
const PRODUCTS_LOOKUP = new Map(PRODUCTS.map((p) => [p.id, p]));

function Step({ n }: { n: number }) {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream">
      {n}
    </span>
  );
}

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  invalid?: boolean;
  hint?: string;
}

function Field({ label, invalid, hint, className, ...rest }: FieldProps) {
  const id = `f-${label.replace(/\W+/g, '-').toLowerCase()}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink-soft">
        {label}
      </label>
      <input
        id={id}
        {...rest}
        aria-invalid={invalid}
        className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm font-bold outline-none transition-colors placeholder:font-medium placeholder:text-ink/25 focus:border-accent ${
          invalid ? 'border-red-400 bg-red-50/50' : 'border-ink/12'
        }`}
      />
      {invalid && hint && <p className="mt-1 text-[11px] font-bold text-red-500">{hint}</p>}
    </div>
  );
}

function RadioCard({ name, checked, onChange, title, desc, price }: {
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  desc: string;
  price: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all ${
        checked ? 'border-accent bg-accent/5 shadow-soft' : 'border-ink/10 hover:border-ink/30'
      }`}
      data-cursor="hover"
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-colors ${
          checked ? 'border-accent' : 'border-ink/25'
        }`}
      >
        {checked && <span className="h-2.5 w-2.5 rounded-full bg-accent" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold">{title}</span>
        <span className="block text-[11px] font-semibold text-ink-soft">{desc}</span>
      </span>
      {price && <span className={`text-xs font-extrabold ${price === 'FREE' ? 'text-green-700' : 'text-ink-soft'}`}>{price}</span>}
    </label>
  );
}
