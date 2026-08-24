import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useCart, cartCount } from '../store/cart';
import { useUI, cartAnchor } from '../store/ui';
import { IconBag, IconMenu, IconClose, IconSearch, IconUser } from './bits';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/#categories', label: 'Categories', hash: 'categories' },
  { to: '/shop?sort=discount', label: 'Offers' },
  { to: '/#about', label: 'About', hash: 'about' },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = useCart((s) => s.items);
  const orders = useCart((s) => s.orders);
  const count = cartCount(items);
  const { cartOpen, searchOpen, menuOpen, setCartOpen, setSearchOpen, setMenuOpen, cartPulse } = useUI();
  const badgeRef = useRef<HTMLSpanElement>(null);
  const cartBtnRef = useRef<HTMLButtonElement>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    cartAnchor.el = cartBtnRef.current;
  }, []);

  // scroll behaviour: shrink + hide on scroll down, reveal on up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 220 && y > last + 6 && !cartOpen && !searchOpen && !menuOpen) setHidden(true);
      else if (y < last - 4 || y < 220) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [cartOpen, searchOpen, menuOpen]);

  // cart pulse animation
  useEffect(() => {
    if (!cartPulse || !badgeRef.current) return;
    gsap.fromTo(
      [cartBtnRef.current, badgeRef.current],
      { scale: 1 },
      { scale: 1.25, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.03 },
    );
  }, [cartPulse]);

  useEffect(() => setAccountOpen(false), [location]);

  const go = (to: string) => {
    setMenuOpen(false);
    if (to.includes('#')) {
      const [path, hash] = to.split('#');
      if (location.pathname !== (path || '/')) navigate(path || '/');
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      navigate(to);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? '-translate-y-[130%]' : 'translate-y-0'
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-5">
          <nav
            className={`glass flex items-center justify-between gap-2 rounded-full px-3 shadow-soft transition-all duration-500 sm:px-5 ${
              scrolled ? 'py-2' : 'py-3'
            }`}
            aria-label="Primary"
          >
            {/* brand */}
            <Link to="/" className="group flex items-center gap-2.5" aria-label="Sharma Stationery — home" data-cursor="hover">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-display text-lg font-bold text-cream transition-transform duration-500 group-hover:rotate-[10deg]">
                S.
              </span>
              <span className="hidden flex-col leading-none min-[380px]:flex">
                <span className="shimmer-text font-display text-[15px] font-bold tracking-[0.08em]">SHARMA</span>
                <span className="text-[10px] font-bold tracking-[0.32em] text-ink-soft">STATIONERY</span>
              </span>
            </Link>

            {/* desktop links */}
            <ul className="hidden items-center gap-1 lg:flex">
              {LINKS.map((l) => (
                <li key={l.label}>
                  {l.hash ? (
                    <button
                      onClick={() => go(l.to)}
                      className="rounded-full px-4 py-2 text-[13.5px] font-semibold text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
                      data-cursor="hover"
                    >
                      {l.label}
                    </button>
                  ) : (
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        `rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                          isActive && l.to === location.pathname
                            ? 'bg-ink text-cream'
                            : 'text-ink-soft hover:bg-ink/5 hover:text-ink'
                        }`
                      }
                      data-cursor="hover"
                    >
                      {l.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>

            {/* actions */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5"
                aria-label="Search products"
                data-cursor="hover"
              >
                <IconSearch />
              </button>

              <div className="relative">
                <button
                  onClick={() => setAccountOpen((v) => !v)}
                  className="hidden h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 sm:grid"
                  aria-label="Account"
                  aria-expanded={accountOpen}
                  data-cursor="hover"
                >
                  <IconUser />
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-12 w-56 rounded-2xl border border-ink/10 bg-paper p-2 shadow-lift">
                    <button
                      className="w-full rounded-xl px-4 py-3 text-left text-sm font-semibold hover:bg-ink/5"
                      onClick={() => {
                        setAccountOpen(false);
                        navigate(orders.length ? `/track/${orders[0].id}` : '/track');
                      }}
                    >
                      Track your order
                      <span className="block text-xs font-medium text-ink-soft">
                        {orders.length ? `Latest: #${orders[0].id}` : 'Enter your order number'}
                      </span>
                    </button>
                    <div className="my-1 h-px bg-ink/8" />
                    <button
                      className="w-full rounded-xl px-4 py-3 text-left text-sm font-semibold hover:bg-ink/5"
                      onClick={() => useUI.getState().pushToast({ title: 'Demo account', body: 'Sign-in is disabled in this demo storefront.' })}
                    >
                      Sign in
                      <span className="block text-xs font-medium text-ink-soft">Save addresses &amp; faster checkout</span>
                    </button>
                  </div>
                )}
              </div>

              <button
                ref={cartBtnRef}
                onClick={() => setCartOpen(true)}
                className="relative grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5"
                aria-label={`Open cart, ${count} items`}
                data-cursor="hover"
              >
                <IconBag />
                {count > 0 && (
                  <span
                    ref={badgeRef}
                    className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-extrabold text-white"
                  >
                    {count}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <IconClose /> : <IconMenu />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* mobile full-screen menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-cream/95 backdrop-blur-xl lg:hidden" role="dialog" aria-label="Menu">
          <div className="flex flex-1 flex-col justify-center gap-1 px-8 pt-20">
            {LINKS.map((l, i) => (
              <button
                key={l.label}
                onClick={() => go(l.to)}
                className="group flex items-center justify-between border-b border-ink/8 py-5 text-left"
                style={{ animation: `menu-in 0.5s ${0.06 * i}s cubic-bezier(0.22,1,0.36,1) both` }}
              >
                <span className="font-display text-3xl font-bold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-2">
                  {l.label}
                </span>
                <span className="text-ink-soft">→</span>
              </button>
            ))}
          </div>
          <p className="px-8 pb-10 text-xs font-semibold tracking-[0.24em] text-ink-soft">
            EVERYTHING YOU NEED. BEST QUALITY.
          </p>
          <style>{`@keyframes menu-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }`}</style>
        </div>
      )}
    </>
  );
}
