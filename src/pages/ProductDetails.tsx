import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProduct, productsByCategory } from '../data/products';
import { inr, discountPct, formatDate, addDays } from '../lib/format';
import { Stars, IconArrow, IconMinus, IconPlus, IconShield, IconReturn, IconTruck, IconCash, IconHeart } from '../components/bits';
import { useCart } from '../store/cart';
import { useUI, flyToCart } from '../store/ui';
import ProductViewer from '../three/ProductViewer';
import ProductCard from '../components/ProductCard';

type Tab = 'description' | 'specs' | 'reviews';

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProduct(id ?? '');
  const navigate = useNavigate();
  const add = useCart((s) => s.add);
  const { pushToast } = useUI();

  const [color, setColor] = useState(product?.colors[0]?.name ?? '');
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<Tab>('description');
  const [autoRotate, setAutoRotate] = useState(true);
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>(product ? '3d' : 'photo');
  const [pin, setPin] = useState('');
  const [wished, setWished] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const related = useMemo(
    () => (product ? productsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4) : []),
    [product],
  );

  if (!product) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-6xl font-bold text-ink/15">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-sm font-medium text-ink-soft">
          We couldn&rsquo;t find that product. It may have been moved or sold out.
        </p>
        <Link to="/shop" className="btn btn-primary mt-8">
          <span className="sweep" /> Back to the shop
        </Link>
      </main>
    );
  }

  const pct = discountPct(product.price, product.mrp);
  const selectedHex = product.colors.find((c) => c.name === color)?.hex;

  const doAdd = () => {
    add(product, color, qty);
    useUI.getState().pulseCart();
    if (imgRef.current) flyToCart(imgRef.current);
    pushToast({
      title: 'Added to Cart',
      body: `${product.name} × ${qty}`,
      action: { label: 'View Cart', onClick: () => useUI.getState().setCartOpen(true) },
    });
  };

  const buyNow = () => {
    add(product, color, qty);
    navigate('/checkout');
  };

  const ratingBars = [5, 4, 3, 2, 1].map((star) => ({
    star,
    pct:
      star === 5 ? 72 :
      star === 4 ? 18 :
      star === 3 ? 6 :
      star === 2 ? 3 : 1,
  }));

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      {/* breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-ink-soft">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link to="/" className="hover:text-ink">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link to="/shop" className="hover:text-ink">Shop</Link></li>
          <li aria-hidden>/</li>
          <li><Link to={`/shop?cat=${product.category}`} className="hover:text-ink">{product.subcategory}</Link></li>
          <li aria-hidden>/</li>
          <li className="text-ink" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* --------- viewer --------- */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-ink/8 bg-gradient-to-br from-cream to-cream-deep shadow-soft">
            {viewMode === '3d' ? (
              <ProductViewer
                kind={product.model}
                colorHex={selectedHex}
                autoRotate={autoRotate}
                fallbackImg={product.image}
                alt={`${product.name} interactive 3D view`}
                className="h-full w-full"
              />
            ) : (
              <img
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  setViewMode('3d');
                }}
              />
            )}
            {/* hidden img used as fly-to-cart source */}
            <img ref={imgRef} src={product.image} alt="" aria-hidden className="hidden" onError={(e) => ((e.target as HTMLImageElement).src = '/products/notebook-a5.jpg')} />

            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-cream">
                {product.badge}
              </span>
            )}
            {pct > 0 && (
              <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1.5 text-xs font-extrabold text-white">
                {pct}% OFF
              </span>
            )}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink/85 p-1.5 backdrop-blur">
              <button
                onClick={() => setViewMode('3d')}
                aria-pressed={viewMode === '3d'}
                className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold tracking-widest transition-colors ${viewMode === '3d' ? 'bg-accent text-white' : 'text-cream/70 hover:text-cream'}`}
              >
                360° VIEW
              </button>
              <button
                onClick={() => setViewMode('photo')}
                aria-pressed={viewMode === 'photo'}
                className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold tracking-widest transition-colors ${viewMode === 'photo' ? 'bg-accent text-white' : 'text-cream/70 hover:text-cream'}`}
              >
                PHOTO
              </button>
            </div>
          </div>
          {viewMode === '3d' && (
            <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-ink-soft">
              <span>Drag to rotate · Scroll to zoom · Double-click to reset</span>
              <button
                onClick={() => setAutoRotate((a) => !a)}
                aria-pressed={autoRotate}
                className={`rounded-full border px-3 py-1 transition-colors ${autoRotate ? 'border-accent bg-accent/10 text-accent-deep' : 'border-ink/15 hover:border-ink/40'}`}
              >
                Auto-rotate {autoRotate ? 'on' : 'off'}
              </button>
            </div>
          )}
        </div>

        {/* --------- info --------- */}
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.24em] text-ink-soft">{product.brand}</span>
            <button
              onClick={() => setWished((w) => !w)}
              aria-pressed={wished}
              aria-label="Toggle wishlist"
              className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                wished ? 'border-accent bg-accent/10 text-accent-deep' : 'border-ink/15 hover:border-ink/40'
              }`}
            >
              <IconHeart filled={wished} /> {wished ? 'Saved' : 'Wishlist'}
            </button>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2">
            <Stars rating={product.rating} size={16} />
            <span className="text-sm font-bold">{product.rating}</span>
            <button onClick={() => setTab('reviews')} className="text-sm font-semibold text-ink-soft underline-offset-4 hover:underline">
              {product.reviewCount.toLocaleString('en-IN')} ratings
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-4xl font-bold">{inr(product.price)}</span>
            {product.mrp && (
              <>
                <span className="text-lg font-semibold text-ink-soft line-through">{inr(product.mrp)}</span>
                <span className="rounded-full bg-green-600/10 px-2.5 py-1 text-xs font-extrabold text-green-700">
                  Save {inr(product.mrp - product.price)} ({pct}%)
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-[11px] font-semibold text-ink-soft">Inclusive of all taxes</p>

          <p className="mt-5 text-[15px] font-medium leading-relaxed text-ink-soft">{product.description}</p>

          {/* colours */}
          {product.colors.length > 1 && (
            <div className="mt-6">
              <p className="text-xs font-bold">
                Colour: <span className="text-ink-soft">{color}</span>
              </p>
              <div className="mt-2.5 flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={`Colour ${c.name}`}
                    aria-pressed={color === c.name}
                    className={`h-9 w-9 rounded-full border-2 transition-all ${
                      color === c.name ? 'scale-110 border-ink shadow-soft' : 'border-ink/15 hover:border-ink/40'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* qty + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1 rounded-full border border-ink/12 p-1.5">
              <button className="grid h-8 w-8 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-40" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
                <IconMinus />
              </button>
              <span className="w-8 text-center font-display text-sm font-bold" aria-live="polite">{qty}</span>
              <button className="grid h-8 w-8 place-items-center rounded-full hover:bg-ink/5" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">
                <IconPlus />
              </button>
            </div>
            <button className="btn btn-primary flex-1 sm:flex-none" onClick={doAdd} data-cursor="hover">
              <span className="sweep" /> Add to Cart
            </button>
            <button className="btn btn-accent flex-1 sm:flex-none" onClick={buyNow} data-cursor="hover">
              <span className="sweep" /> Buy Now <IconArrow />
            </button>
          </div>

          {/* delivery check */}
          <div className="mt-7 rounded-2xl border border-ink/8 bg-paper p-4">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (/^\d{6}$/.test(pin)) {
                  pushToast({ title: `Delivering to ${pin}`, body: `Estimated by ${formatDate(addDays(Date.now(), 3))}` });
                } else {
                  pushToast({ title: 'Enter a valid 6-digit PIN', body: 'e.g. 411030' });
                }
              }}
            >
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter delivery PIN code"
                inputMode="numeric"
                aria-label="Delivery PIN code"
                className="w-full rounded-full border border-ink/12 bg-cream px-4 py-2.5 text-sm font-bold outline-none focus:border-accent"
              />
              <button className="btn btn-ghost shrink-0 !px-5 !py-2.5 text-sm" data-cursor="hover">Check</button>
            </form>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-xs font-semibold text-ink-soft sm:grid-cols-2">
              <li className="flex items-center gap-2.5"><IconTruck className="h-4 w-4 text-accent-deep" /> Free delivery over ₹499</li>
              <li className="flex items-center gap-2.5"><IconShield className="h-4 w-4 text-accent-deep" /> 100% genuine products</li>
              <li className="flex items-center gap-2.5"><IconReturn className="h-4 w-4 text-accent-deep" /> 7-day easy returns</li>
              <li className="flex items-center gap-2.5"><IconCash className="h-4 w-4 text-accent-deep" /> Cash on Delivery available</li>
            </ul>
          </div>

          {/* tabs */}
          <div className="mt-10">
            <div className="flex gap-1 border-b border-ink/10" role="tablist" aria-label="Product information">
              {(
                [
                  ['description', 'Description'],
                  ['specs', 'Specifications'],
                  ['reviews', `Reviews (${product.reviews.length})`],
                ] as [Tab, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`relative px-4 py-3 text-sm font-bold transition-colors ${
                    tab === id ? 'text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {label}
                  {tab === id && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent" />}
                </button>
              ))}
            </div>

            <div className="pt-6">
              {tab === 'description' && (
                <p className="max-w-prose text-sm font-medium leading-relaxed text-ink-soft">
                  {product.description} Every item at Sharma Stationery is shelf-checked before dispatch — so what
                  reaches your desk is exactly what left ours, in perfect condition.
                </p>
              )}
              {tab === 'specs' && (
                <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {product.specs.map((s) => (
                    <div key={s.label} className="flex justify-between gap-4 border-b border-ink/8 pb-2.5 text-sm">
                      <dt className="font-semibold text-ink-soft">{s.label}</dt>
                      <dd className="text-right font-bold">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {tab === 'reviews' && (
                <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
                  <div>
                    <p className="font-display text-5xl font-bold">{product.rating}</p>
                    <Stars rating={product.rating} />
                    <p className="mt-1 text-xs font-semibold text-ink-soft">{product.reviewCount.toLocaleString('en-IN')} verified ratings</p>
                    <div className="mt-4 space-y-1.5">
                      {ratingBars.map((b) => (
                        <div key={b.star} className="flex items-center gap-2 text-[11px] font-bold text-ink-soft">
                          <span className="w-3">{b.star}</span>
                          <span className="text-gold">★</span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/8">
                            <div className="h-full rounded-full bg-gold" style={{ width: `${b.pct}%` }} />
                          </div>
                          <span className="w-7 text-right">{b.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <ul className="space-y-5">
                    {product.reviews.map((r, i) => (
                      <li key={i} className="rounded-2xl border border-ink/8 bg-paper p-5">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold">{r.name}</p>
                          <span className="text-[11px] font-semibold text-ink-soft">{r.date}</span>
                        </div>
                        <Stars rating={r.rating} size={12} />
                        <p className="mt-2 text-sm font-medium leading-relaxed text-ink-soft">{r.text}</p>
                        <p className="mt-2 text-[10px] font-extrabold uppercase tracking-wider text-green-700">Verified purchase</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-24">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-3xl font-bold">You may also like</h2>
            <Link to={`/shop?cat=${product.category}`} className="text-sm font-bold text-accent-deep underline-offset-4 hover:underline">
              More {product.subcategory} →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
