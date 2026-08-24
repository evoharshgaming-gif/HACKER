import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useUI } from '../store/ui';
import { searchProducts, CATEGORIES } from '../data/products';
import { inr } from '../lib/format';
import { IconClose, IconSearch } from './bits';

const RECENTS_KEY = 'sharma-stationery-recent-searches';
const POPULAR = ['blue pen', 'notebook', 'highlighter', 'fountain pen', 'geometry box', 'colour pencils'];

function getRecents(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENTS_KEY) ?? '[]');
  } catch {
    return [];
  }
}
function pushRecent(q: string) {
  const next = [q, ...getRecents().filter((r) => r.toLowerCase() !== q.toLowerCase())].slice(0, 6);
  localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
}

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI();
  const [q, setQ] = useState('');
  const [debounced, setDebounced] = useState('');
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setDebounced(q), 120);
    return () => clearTimeout(t);
  }, [q]);

  const results = useMemo(() => searchProducts(debounced, 8), [debounced]);
  const matchedCats = useMemo(
    () =>
      debounced.trim()
        ? CATEGORIES.filter(
            (c) =>
              c.label.toLowerCase().includes(debounced.toLowerCase()) ||
              c.items.some((i) => i.toLowerCase().includes(debounced.toLowerCase())),
          )
        : [],
    [debounced],
  );

  useEffect(() => {
    if (!searchOpen) return;
    setQ('');
    setActive(-1);
    gsap.fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo('[data-search-inner]', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 });
    setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSearchOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [searchOpen, setSearchOpen]);

  useEffect(() => setActive(-1), [results.length]);

  if (!searchOpen) return null;

  const choose = (path: string, query?: string) => {
    if (query) pushRecent(query);
    setSearchOpen(false);
    navigate(path);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(-1, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (active >= 0 && results[active]) choose(`/product/${results[active].id}`, q);
      else if (q.trim()) choose(`/shop?q=${encodeURIComponent(q.trim())}`, q);
    }
  };

  return (
    <div ref={rootRef} className="fixed inset-0 z-[80] bg-cream/95 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label="Search">
      <div className="mx-auto flex h-full max-w-3xl flex-col px-5 pb-10 pt-24 sm:pt-28">
        {/* input */}
        <div data-search-inner className="flex items-center gap-3 border-b-2 border-ink/15 pb-4 focus-within:border-accent">
          <IconSearch className="h-6 w-6 shrink-0 text-ink-soft" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search pens, notebooks, brands…"
            aria-label="Search products"
            autoComplete="off"
            className="w-full bg-transparent font-display text-2xl font-bold outline-none placeholder:text-ink/25 sm:text-3xl"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-ink/5"
            aria-label="Close search"
          >
            <IconClose />
          </button>
        </div>

        <div className="mt-6 flex-1 overflow-y-auto no-scrollbar">
          {/* idle state */}
          {!debounced.trim() && (
            <div data-search-inner>
              {getRecents().length > 0 && (
                <>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink-soft">Recent searches</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {getRecents().map((r) => (
                      <button key={r} onClick={() => setQ(r)} className="rounded-full border border-ink/12 px-4 py-2 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-cream">
                        {r}
                      </button>
                    ))}
                  </div>
                </>
              )}
              <p className="mt-7 text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink-soft">Popular right now</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR.map((p) => (
                  <button key={p} onClick={() => setQ(p)} className="rounded-full border border-ink/12 px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:bg-accent hover:text-white">
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* category matches */}
          {matchedCats.length > 0 && (
            <div data-search-inner className="mb-6">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink-soft">Categories</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {matchedCats.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => choose(`/shop?cat=${c.id}`, q)}
                    className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-cream transition-colors hover:bg-accent"
                  >
                    {c.label} →
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* product results */}
          {debounced.trim() && results.length > 0 && (
            <ul data-search-inner className="space-y-2">
              {results.map((p, i) => (
                <li key={p.id}>
                  <Link
                    to={`/product/${p.id}`}
                    onClick={() => choose(`/product/${p.id}`, q)}
                    className={`flex items-center gap-4 rounded-2xl border p-3 transition-all ${
                      active === i ? 'border-accent bg-accent/5' : 'border-ink/8 bg-paper hover:border-ink/25'
                    }`}
                  >
                    <img src={p.image} alt="" className="h-14 w-14 shrink-0 rounded-xl bg-cream-deep object-cover" loading="lazy" onError={(e) => ((e.target as HTMLImageElement).style.visibility = 'hidden')} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{p.name}</p>
                      <p className="text-xs font-semibold text-ink-soft">
                        {p.brand} · {p.subcategory}
                      </p>
                    </div>
                    <span className="font-display text-sm font-bold">{inr(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {/* no results */}
          {debounced.trim().length > 1 && results.length === 0 && (
            <div data-search-inner className="mt-16 text-center">
              <p className="font-display text-2xl font-bold">No products found</p>
              <p className="mt-2 text-sm font-medium text-ink-soft">
                Try &ldquo;pen&rdquo;, &ldquo;notebook&rdquo; or a brand like &ldquo;Camlin&rdquo;.
              </p>
            </div>
          )}
        </div>

        <p data-search-inner className="pt-4 text-center text-[11px] font-semibold tracking-wider text-ink-soft">
          ↑↓ navigate · Enter select · Esc close
        </p>
      </div>
    </div>
  );
}
