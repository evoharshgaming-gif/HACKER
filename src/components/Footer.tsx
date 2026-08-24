import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import { useUI } from '../store/ui';
import { IconInstagram, IconFacebook, IconWhatsApp, IconArrow } from './bits';

export default function Footer() {
  const pushToast = useUI((s) => s.pushToast);

  return (
    <footer className="mt-24 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
        {/* brand + newsletter */}
        <div className="flex flex-col gap-10 border-b border-cream/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <p className="shimmer-text-light font-display text-3xl font-bold tracking-[0.12em] sm:text-4xl">
              SHARMA STATIONERY
            </p>
            <p className="mt-3 text-xs font-bold tracking-[0.34em] text-cream/60">
              EVERYTHING YOU NEED. BEST QUALITY.
            </p>
            <p className="mt-5 text-sm font-medium leading-relaxed text-cream/70">
              Serving students, artists and offices since 1999 — now delivering across India.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: <IconInstagram />, label: 'Instagram' },
                { icon: <IconFacebook />, label: 'Facebook' },
                { icon: <IconWhatsApp />, label: 'WhatsApp' },
              ].map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  onClick={() => pushToast({ title: `${s.label}`, body: 'Social links open in the production store.' })}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 transition-all hover:border-accent hover:bg-accent"
                  data-cursor="hover"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          <form
            className="w-full max-w-sm"
            onSubmit={(e) => {
              e.preventDefault();
              pushToast({ title: 'Subscribed!', body: 'Stationery offers will land in your inbox.' });
              (e.target as HTMLFormElement).reset();
            }}
          >
            <label htmlFor="newsletter" className="text-xs font-extrabold uppercase tracking-[0.2em] text-cream/60">
              Get offers &amp; new arrivals
            </label>
            <div className="mt-3 flex overflow-hidden rounded-full border border-cream/20 bg-white/5 focus-within:border-accent">
              <input
                id="newsletter"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full bg-transparent px-5 py-3 text-sm font-semibold outline-none placeholder:text-cream/40"
              />
              <button className="grid w-12 shrink-0 place-items-center bg-accent text-white transition-colors hover:bg-accent-deep" aria-label="Subscribe">
                <IconArrow />
              </button>
            </div>
          </form>
        </div>

        {/* link columns */}
        <nav className="grid grid-cols-2 gap-10 py-12 sm:grid-cols-4" aria-label="Footer">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cream/50">Shop</p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cream/80">
              <li><Link className="transition-colors hover:text-accent" to="/shop">All Products</Link></li>
              {CATEGORIES.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link className="transition-colors hover:text-accent" to={`/shop?cat=${c.id}`}>{c.label}</Link>
                </li>
              ))}
              <li><Link className="transition-colors hover:text-accent" to="/shop?sort=discount">Today&rsquo;s Offers</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cream/50">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cream/80">
              <li><Link className="transition-colors hover:text-accent" to="/#about">About Us</Link></li>
              <li><Link className="transition-colors hover:text-accent" to="/track">Track Order</Link></li>
              <li><Link className="transition-colors hover:text-accent" to="/policies#contact">Contact</Link></li>
              <li><Link className="transition-colors hover:text-accent" to="/policies#bulk">Bulk / School Orders</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cream/50">Support</p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cream/80">
              <li><Link className="transition-colors hover:text-accent" to="/policies#shipping">Shipping</Link></li>
              <li><Link className="transition-colors hover:text-accent" to="/policies#returns">Returns &amp; Refunds</Link></li>
              <li><Link className="transition-colors hover:text-accent" to="/policies#privacy">Privacy Policy</Link></li>
              <li><Link className="transition-colors hover:text-accent" to="/policies#terms">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cream/50">Visit the store</p>
            <address className="mt-4 space-y-2.5 text-sm font-semibold not-italic text-cream/80">
              <p>Shop No. 12, Stationery Market,<br />Laxmi Road, Pune 411030</p>
              <p><a href="tel:+919876543210" className="transition-colors hover:text-accent">+91 98765 43210</a></p>
              <p><a href="mailto:hello@sharmastationery.in" className="transition-colors hover:text-accent">hello@sharmastationery.in</a></p>
              <p className="text-cream/50">Open all days · 9 AM – 9 PM</p>
            </address>
          </div>
        </nav>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-8 text-center text-xs font-semibold text-cream/50 sm:flex-row sm:text-left">
          <p>© 2026 Sharma Stationery. All rights reserved. Made with care in India.</p>
          <p>Brand names shown are trademarks of their respective owners — no official affiliation implied.</p>
        </div>
      </div>
    </footer>
  );
}
