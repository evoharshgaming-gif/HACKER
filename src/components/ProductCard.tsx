import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { inr, discountPct } from '../lib/format';
import { Stars, IconHeart, IconPlus, ImageFallback } from './bits';
import { useCart } from '../store/cart';
import { useUI, flyToCart } from '../store/ui';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const add = useCart((s) => s.add);
  const { pushToast, setQuickView } = useUI();
  const imgRef = useRef<HTMLImageElement>(null);
  const [wished, setWished] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const pct = discountPct(product.price, product.mrp);

  const addToCart = () => {
    add(product);
    if (imgRef.current && imgOk) flyToCart(imgRef.current);
    useUI.getState().pulseCart();
    pushToast({
      title: 'Added to Cart',
      body: product.name,
      action: { label: 'View Cart', onClick: () => useUI.getState().setCartOpen(true) },
    });
  };

  return (
    <article
      className="group card-lift relative flex flex-col overflow-hidden rounded-3xl border border-ink/8 bg-paper shadow-soft hover:shadow-lift"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* image */}
      <div className="relative overflow-hidden bg-gradient-to-br from-cream to-cream-deep">
        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
          className="block aspect-[4/3]"
          data-cursor="view"
          tabIndex={-1}
        >
          {imgOk ? (
            <img
              ref={imgRef}
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              loading="lazy"
              onError={() => setImgOk(false)}
              className="img-zoom h-full w-full object-cover"
            />
          ) : (
            <ImageFallback
              name={product.subcategory}
              colorHex={product.colors[0]?.hex ?? '#e25822'}
              kind={product.model}
            />
          )}
        </Link>

        {/* chips */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-cream">
              {product.badge}
            </span>
          )}
          {pct > 0 && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-extrabold text-white">−{pct}%</span>
          )}
        </div>

        <button
          onClick={() => setWished((w) => !w)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wished}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border backdrop-blur transition-all ${
            wished ? 'border-accent bg-accent text-white' : 'border-ink/10 bg-paper/80 text-ink hover:border-ink/30'
          }`}
        >
          <IconHeart filled={wished} />
        </button>

        {/* quick view */}
        <button
          onClick={() => setQuickView(product)}
          className="absolute inset-x-4 bottom-3 translate-y-3 rounded-full bg-ink/90 py-2.5 text-xs font-bold tracking-wide text-cream opacity-0 backdrop-blur transition-all duration-300 hover:bg-accent group-hover:translate-y-0 group-hover:opacity-100"
          data-cursor="hover"
        >
          Quick View · 360°
        </button>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-soft">{product.brand}</span>
          <span className="flex items-center gap-1">
            <Stars rating={product.rating} size={11} />
            <span className="text-[10px] font-semibold text-ink-soft">({product.reviewCount.toLocaleString('en-IN')})</span>
          </span>
        </div>
        <Link to={`/product/${product.id}`} className="group/title">
          <h3 className="line-clamp-2 font-display text-[15px] font-bold leading-snug transition-colors group-hover/title:text-accent-deep">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs font-medium text-ink-soft">{product.subcategory}</p>

        <div className="mt-auto flex items-end justify-between pt-3">
          <div className="flex flex-col">
            {product.mrp && <span className="text-[11px] font-semibold text-ink-soft line-through">{inr(product.mrp)}</span>}
            <span className="font-display text-lg font-bold transition-colors group-hover:text-accent-deep">
              {inr(product.price)}
            </span>
          </div>
          <button
            onClick={addToCart}
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-cream shadow-soft transition-all duration-300 hover:scale-110 hover:bg-accent active:scale-95"
            aria-label={`Add ${product.name} to cart`}
            data-cursor="hover"
          >
            <IconPlus />
          </button>
        </div>
      </div>
    </article>
  );
}
