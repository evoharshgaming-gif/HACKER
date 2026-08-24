import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { story } from '../lib/story';
import { usePrefersReducedMotion, usePerfTier, useIsMobile } from '../lib/hooks';
import { useUI } from '../store/ui';
import HeroScene from '../three/HeroScene';
import Safe3D from '../three/Safe3D';
import CategorySection from '../components/CategorySection';
import ProductCard from '../components/ProductCard';
import { FEATURED } from '../data/products';
import { IconArrow, IconShield, IconReturn, IconTruck } from '../components/bits';

gsap.registerPlugin(ScrollTrigger);

const OFFERS = [
  'Festive Offer — Flat 10% off on orders above ₹999',
  'Free delivery over ₹499',
  'School kits & bulk orders at special prices',
  'New: pastel highlighters from DOMS now in store',
];

function OffersMarquee() {
  const row = [...OFFERS, ...OFFERS];
  return (
    <div className="overflow-hidden border-y border-ink/8 bg-paper py-3" aria-label="Offers">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {row.map((o, i) => (
              <span key={`${half}-${i}`} className="flex items-center whitespace-nowrap text-xs font-bold tracking-wide text-ink-soft">
                <span className="mx-4 inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {o}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();
  const tier = usePerfTier();
  const appReady = useUI((s) => s.appReady);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [heroActive, setHeroActive] = useState(true);

  /* pointer parallax feed for the 3D camera */
  useEffect(() => {
    const fn = (e: PointerEvent) => {
      story.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      story.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', fn, { passive: true });
    return () => window.removeEventListener('pointermove', fn);
  }, []);

  /* pause hero canvas when far from viewport */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setHeroActive(e.isIntersecting), { rootMargin: '200px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* intro reveal + scroll cinematics */
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      /* ---------- pinned scroll story (DOM overlay side) ---------- */
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.7,
          onUpdate: (self) => {
            story.progress = self.progress;
          },
        },
      });

      tl.to('#hero-scrollhint', { opacity: 0, y: 20, duration: 0.05 }, 0.02)
        // stage 2: logo rises and dissolves
        .to('#hero-title-block', { yPercent: -120, opacity: 0, scale: 0.94, filter: 'blur(6px)', duration: 0.14 }, 0.15)
        // stage 2.5 caption
        .fromTo('#cap-a', { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.05 }, 0.2)
        .to('#cap-a', { opacity: 0, y: -30, duration: 0.05 }, 0.29)
        // stage 4 caption (showcase)
        .fromTo('#cap-b', { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.05 }, 0.5)
        .to('#cap-b', { opacity: 0, y: -30, duration: 0.05 }, 0.59)
        // stage 5 caption (lineup)
        .fromTo('#cap-c', { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.05 }, 0.64)
        .to('#cap-c', { opacity: 0, y: -30, duration: 0.05 }, 0.73)
        // stage 6 caption (categories teaser)
        .fromTo('#cap-d', { opacity: 0, y: 46, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.06 }, 0.79)
        .to('#cap-d', { opacity: 0, y: -40, duration: 0.06 }, 0.95)
        // fade the 3D stage out as we hand over to normal sections
        .to('#hero-canvas', { opacity: 0, duration: 0.07 }, 0.93)
        .to('#hero-vignette', { opacity: 0, duration: 0.07 }, 0.94);

      /* ---------- section reveal on scroll ---------- */
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          },
        );
      });
    }, sectionRef);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
      story.progress = 0;
    };
  }, [reduced]);

  /* hero intro timeline, gated behind the loader */
  useEffect(() => {
    if (!appReady || reduced) return;
    const tl = gsap.timeline({ delay: 0.1 });
    tl.fromTo(
      '#hero-title-block',
      { scale: 0.86, opacity: 0, filter: 'blur(10px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.15, ease: 'power3.out' },
    )
      .fromTo('#hero-eyebrow', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.45)
      .fromTo('#hero-sub', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.65)
      .fromTo('#hero-cta', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.85)
      .fromTo('#hero-scrollhint', { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.15);
    return () => {
      tl.kill();
    };
  }, [appReady, reduced]);

  const heroCanvas = (
    <div id="hero-canvas" className="absolute inset-0" aria-hidden>
      <Safe3D
        className="h-full w-full"
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <img src="/products/notebook-a5.jpg" alt="" className="max-h-[60vh] rounded-3xl shadow-lift" />
          </div>
        }
      >
        <HeroScene quality={reduced ? 0 : mobile ? Math.min(tier, 1) as 0 | 1 : tier} active={heroActive} />
      </Safe3D>
    </div>
  );

  /* ---------------- reduced-motion: single static hero ---------------- */
  if (reduced) {
    return (
      <main>
        <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-5 pt-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#ece5d4_0%,#f6f2e9_65%)]" aria-hidden />
          {heroCanvas}
          <div className="relative z-10 max-w-4xl text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-accent-deep">Pune&rsquo;s most loved stationery store · Est. 1999</p>
            <h1 className="shimmer-text mt-6 font-display text-[clamp(2.6rem,9vw,7rem)] font-bold leading-[0.98] tracking-tight">
              SHARMA STATIONERY
            </h1>
            <p className="mt-6 font-display text-lg font-bold tracking-[0.22em] text-ink-soft">EVERYTHING YOU NEED. BEST QUALITY.</p>
            <Link to="/shop" className="btn btn-accent mt-10">
              <span className="sweep" />
              Explore Collection <IconArrow />
            </Link>
          </div>
        </section>
        <OffersMarquee />
        <CategorySection />
        <FeaturedSection />
        <AboutSection />
      </main>
    );
  }

  /* ---------------- full cinematic experience ---------------- */
  return (
    <main ref={sectionRef}>
      {/* pinned hero story */}
      <section className="relative h-[420vh] sm:h-[520vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
          {/* backdrop washes */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#ece5d4_0%,#f6f2e9_62%)]" aria-hidden />
          <div id="hero-vignette" className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(28,25,19,0.07)_100%)]" aria-hidden />

          {heroCanvas}

          {/* overlays */}
          <div className="pointer-events-none absolute inset-0 z-[3] flex flex-col items-center justify-center px-5 text-center">
            <div id="hero-title-block" className="opacity-0">
              <p id="hero-eyebrow" className="text-[10px] font-extrabold uppercase tracking-[0.34em] text-accent-deep opacity-0 sm:text-[11px]">
                Pune&rsquo;s most loved stationery store · Est. 1999
              </p>
              <h1
                id="hero-title"
                className="shimmer-text mt-5 font-display text-[clamp(2.5rem,8.5vw,7rem)] font-bold leading-[0.98] tracking-tight"
              >
                SHARMA STATIONERY
              </h1>
              <p id="hero-sub" className="mt-6 font-display text-sm font-bold tracking-[0.26em] text-ink-soft opacity-0 sm:text-base">
                EVERYTHING YOU NEED. BEST QUALITY.
              </p>
              <div id="hero-cta" className="pointer-events-auto mt-9 flex items-center justify-center gap-3 opacity-0">
                <Link to="/shop" className="btn btn-accent" data-cursor="hover">
                  <span className="sweep" />
                  Explore Collection <IconArrow />
                </Link>
                <Link to="/#categories" className="btn btn-ghost hidden sm:inline-flex" data-cursor="hover" onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  Browse Categories
                </Link>
              </div>
            </div>

            {/* stage captions */}
            <StageCaption id="cap-a" kicker="The classic, reimagined" title="Every great idea starts on a blank page." />
            <StageCaption id="cap-b" kicker="Handpicked for you" title="Showcase quality — inspected one by one." />
            <StageCaption id="cap-c" kicker="5,000+ products in store" title="From HB pencils to office desks — one roof, zero compromise." />
            <div id="cap-d" className="pointer-events-auto absolute inset-x-0 flex flex-col items-center gap-5 opacity-0">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-accent-deep">Collections</p>
              <h2 className="max-w-2xl font-display text-4xl font-bold sm:text-5xl">Find Your Perfect Stationery</h2>
              <button
                className="btn btn-primary"
                data-cursor="hover"
                onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="sweep" />
                Explore the categories
              </button>
            </div>
          </div>

          {/* scroll hint */}
          <div id="hero-scrollhint" className="absolute bottom-8 left-1/2 z-[3] flex -translate-x-1/2 flex-col items-center gap-2 opacity-0">
            <span className="text-[10px] font-extrabold tracking-[0.3em] text-ink-soft">SCROLL TO EXPLORE</span>
            <span className="block h-9 w-[22px] rounded-full border-2 border-ink/25 p-1">
              <span className="block h-2 w-full animate-bounce rounded-full bg-accent" />
            </span>
          </div>
        </div>
      </section>

      <OffersMarquee />
      <CategorySection />
      <FeaturedSection />
      <AboutSection />
    </main>
  );
}

function StageCaption({ id, kicker, title }: { id: string; kicker: string; title: string }) {
  return (
    <div id={id} className="absolute inset-x-0 flex flex-col items-center gap-4 px-6 opacity-0">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-accent-deep">{kicker}</p>
      <h2 className="max-w-3xl text-balance font-display text-4xl font-bold leading-tight sm:text-5xl">{title}</h2>
    </div>
  );
}

function FeaturedSection() {
  return (
    <section id="featured" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6">
      <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-accent-deep">Made in India, loved across it</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Featured Stationery</h2>
        </div>
        <Link to="/shop" className="btn btn-ghost" data-cursor="hover">
          View all products <IconArrow />
        </Link>
      </div>
      <div className="reveal grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {FEATURED.slice(0, 8).map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  const stats = [
    { k: '25+', v: 'Years of trust' },
    { k: '5,000+', v: 'Products in store' },
    { k: '40k+', v: 'Happy customers' },
    { k: '4.9★', v: 'Average rating' },
  ];
  const promises = [
    { icon: <IconTruck />, t: 'Same-day local delivery', d: 'Order by 4 PM in Pune city limits' },
    { icon: <IconShield />, t: '100% genuine brands', d: 'Sourced directly from distributors' },
    { icon: <IconReturn />, t: 'Easy 7-day returns', d: 'No-questions-asked on unused items' },
  ];
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="reveal overflow-hidden rounded-[2.5rem] bg-ink text-cream">
        <div className="grid gap-10 p-8 sm:p-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-accent">Our story</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
              A tiny shop on Laxmi Road. A city&rsquo;s favourite stationery store.
            </h2>
            <p className="mt-6 text-sm font-medium leading-relaxed text-cream/70">
              What started in 1999 as a 10×10 counter outside a school is today Pune&rsquo;s most complete stationery
              destination. We still do the same three things: stock everything, price it fairly, and know our regulars
              by name. Now, we deliver that same shop to your doorstep.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.v}>
                  <p className="font-display text-2xl font-bold text-accent">{s.k}</p>
                  <p className="mt-1 text-[11px] font-bold tracking-wide text-cream/60">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {promises.map((p) => (
              <div key={p.t} className="flex items-center gap-4 rounded-2xl border border-cream/10 bg-white/5 p-5 backdrop-blur transition-colors hover:border-accent/40">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">{p.icon}</span>
                <div>
                  <p className="font-display text-base font-bold">{p.t}</p>
                  <p className="text-xs font-medium text-cream/60">{p.d}</p>
                </div>
              </div>
            ))}
            <Link to="/shop" className="btn btn-accent mt-2 w-fit" data-cursor="hover">
              <span className="sweep" />
              Start shopping <IconArrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
