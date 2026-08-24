import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, type Category } from '../data/products';
import { useInView, useIsMobile } from '../lib/hooks';
import CategoryCanvas from '../three/CategoryScene';
import { IconArrow } from './bits';

function CategoryCard({ cat, index }: { cat: Category; index: number }) {
  const [hovered, setHovered] = useState(false);
  const { ref, inView } = useInView<HTMLAnchorElement>('80px');
  const isMobile = useIsMobile();

  return (
    <Link
      ref={ref}
      to={`/shop?cat=${cat.id}`}
      className="group reveal relative flex flex-col overflow-hidden rounded-3xl border border-ink/8 bg-paper shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-lift"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="view"
      aria-label={`Browse ${cat.label}`}
      style={{ transitionDelay: `${index * 40}ms` }}
    >
      <div className="relative h-[220px] shrink-0 overflow-hidden bg-gradient-to-b from-cream to-paper">
        {inView && <CategoryCanvas category={cat.id} hovered={hovered} active={inView} />}
        <span className="absolute right-4 top-4 rounded-full bg-ink/6 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-ink-soft backdrop-blur transition-colors group-hover:bg-accent group-hover:text-white">
          {cat.items.length}+ items
        </span>
      </div>
      <div className="flex items-end justify-between gap-3 p-5">
        <div>
          <h3 className="font-display text-xl font-bold transition-colors duration-300 group-hover:text-accent-deep">
            {cat.label}
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-ink-soft">{isMobile ? cat.tagline : cat.items.join(' · ')}</p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
          <IconArrow />
        </span>
      </div>
    </Link>
  );
}

export default function CategorySection() {
  return (
    <section id="categories" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32">
      <div className="reveal mb-12 max-w-2xl sm:mb-16">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-accent-deep">Collections</p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Find Your Perfect Stationery
        </h2>
        <p className="mt-4 text-base font-medium leading-relaxed text-ink-soft">
          Five carefully curated worlds — from the first pencil of a student to the fountain pen of a collector.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat, i) => (
          <div key={cat.id} className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
            <CategoryCard cat={cat} index={i} />
          </div>
        ))}
        {/* store promise tile */}
        <Link
          to="/shop"
          className="reveal group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl bg-ink p-6 text-cream shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-lift"
          data-cursor="hover"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/25 blur-2xl transition-all duration-700 group-hover:bg-accent/45"
            aria-hidden
          />
          <p className="max-w-[220px] font-display text-2xl font-bold leading-snug">
            5,000+ products. One trusted shop.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent">
            Browse everything <IconArrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </section>
  );
}
