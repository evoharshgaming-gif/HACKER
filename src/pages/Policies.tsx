import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SECTIONS = [
  {
    id: 'shipping',
    title: 'Shipping Policy',
    body: `We ship across India within 24 hours of your order. Delivery is 3–4 days for standard shipping and next-day for express in metro cities. Delivery is free on orders above ₹499 (after discounts); a flat ₹40 fee applies otherwise. Same-day delivery is available within Pune city for orders placed before 4 PM. Every order ships in a protective Sharma Stationery parcel.`,
  },
  {
    id: 'returns',
    title: 'Returns & Refunds',
    body: `Unused items in original packaging can be returned within 7 days of delivery — no questions asked. Refunds are processed to the original payment method within 3–5 business days after we receive the item. Cash on Delivery orders are refunded via UPI. Defective or damaged items are replaced immediately; just send us a photo.`,
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    body: `We collect only what we need to deliver your order: your name, address, phone number and order history. This demo storefront stores everything locally in your browser — nothing leaves your device. In production, we never sell or share customer data with third parties, and all payment processing happens through PCI-DSS compliant gateways.`,
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    body: `Prices shown include GST. Product images are for representation; minor packaging differences may occur. Brand names (Classmate, Camlin, DOMS, Nataraj, Apsara, Flair, Reynolds, Cello, Faber-Castell and others) belong to their respective owners and are shown only to identify genuine products we retail. Bulk and institutional orders are subject to custom quotations.`,
  },
  {
    id: 'bulk',
    title: 'Bulk & School Orders',
    body: `Schools, coaching institutes and offices get dedicated pricing on notebooks, registers, pens and art supplies. We deliver complete class kits — labelled per student — across Maharashtra. Write to bulk@sharmastationery.in or call +91 98765 43210 for a same-day quotation.`,
  },
  {
    id: 'contact',
    title: 'Contact Us',
    body: `Sharma Stationery, Shop No. 12, Stationery Market, Laxmi Road, Pune 411030. Phone/WhatsApp: +91 98765 43210. Email: hello@sharmastationery.in. Open all days, 9 AM – 9 PM. We usually reply within the hour during store timings.`,
  },
];

export default function Policies() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-accent-deep">Sharma Stationery</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Policies &amp; Information</h1>
      <nav aria-label="Policy sections" className="mt-8 flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-full border border-ink/12 bg-paper px-4 py-2 text-xs font-bold transition-colors hover:border-accent hover:text-accent-deep"
          >
            {s.title}
          </a>
        ))}
      </nav>
      <div className="mt-10 space-y-6">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 rounded-3xl border border-ink/8 bg-paper p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-2xl font-bold">{s.title}</h2>
            <p className="mt-3 text-sm font-medium leading-relaxed text-ink-soft">{s.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
