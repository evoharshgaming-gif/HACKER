import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, PRODUCTS, searchProducts, type CategoryId } from '../data/products';
import { discountPct } from '../lib/format';
import ProductCard from '../components/ProductCard';
import { IconSearch, IconClose } from '../components/bits';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

const SORTS: { id: Sort; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'discount', label: 'Biggest discount' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'rating', label: 'Top rated' },
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const cat = (params.get('cat') ?? 'all') as CategoryId | 'all';
  const sort = (params.get('sort') ?? 'featured') as Sort;
  const [qInput, setQInput] = useState(q);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'all' && value !== 'featured') next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const products = useMemo(() => {
    let list = q.trim() ? searchProducts(q, 60) : [...PRODUCTS];
    if (cat !== 'all') list = list.filter((p) => p.category === cat);
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'discount': list.sort((a, b) => discountPct(b.price, b.mrp) - discountPct(a.price, a.mrp)); break;
      default:
        list.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    }
    return list;
  }, [q, cat, sort]);

  const activeCatLabel = cat === 'all' ? 'All Products' : CATEGORIES.find((c) => c.id === cat)?.label;

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      {/* header */}
      <header className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-accent-deep">
              {q ? `Results for “${q}”` : 'The full catalogue'}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {q ? 'Search Results' : activeCatLabel}
            </h1>
          </div>
          {/* inline search */}
          <form
            role="search"
            className="flex w-full max-w-sm items-center gap-2 rounded-full border border-ink/12 bg-paper px-4 py-2.5 focus-within:border-accent"
            onSubmit={(e) => {
              e.preventDefault();
              setParam('q', qInput);
            }}
          >
            <IconSearch className="h-4 w-4 shrink-0 text-ink-soft" />
            <input
              value={qInput}
              onChange={(e) => setQInput(e.target.value)}
              placeholder="Search within the shop…"
              aria-label="Search products"
              className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-ink/30"
            />
            {qInput && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => { setQInput(''); setParam('q', ''); }}
                className="grid h-6 w-6 place-items-center rounded-full hover:bg-ink/5"
              >
                <IconClose className="h-3.5 w-3.5" />
              </button>
            )}
          </form>
        </div>

        {/* chips + sort */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categories">
            <FilterChip active={cat === 'all'} onClick={() => setParam('cat', 'all')}>All</FilterChip>
            {CATEGORIES.map((c) => (
              <FilterChip key={c.id} active={cat === c.id} onClick={() => setParam('cat', c.id)}>
                {c.label}
              </FilterChip>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-ink-soft">{products.length} products</span>
            <select
              value={sort}
              onChange={(e) => setParam('sort', e.target.value)}
              aria-label="Sort products"
              className="cursor-pointer rounded-full border border-ink/12 bg-paper px-4 py-2 text-xs font-bold outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* grid */}
      {products.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-24 text-center">
          <p className="font-display text-3xl font-bold">No products found</p>
          <p className="mx-auto mt-3 max-w-sm text-sm font-medium text-ink-soft">
            Nothing matches &ldquo;{q}&rdquo; {cat !== 'all' && `in ${activeCatLabel}`}. Try a different spelling or browse
            the full catalogue.
          </p>
          <button
            className="btn btn-primary mt-6"
            onClick={() => {
              setQInput('');
              setParam('q', '');
              setParam('cat', 'all');
            }}
          >
            <span className="sweep" />
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
        active ? 'bg-ink text-cream shadow-soft' : 'border border-ink/12 bg-paper text-ink-soft hover:border-ink/40 hover:text-ink'
      }`}
      data-cursor="hover"
    >
      {children}
    </button>
  );
}
