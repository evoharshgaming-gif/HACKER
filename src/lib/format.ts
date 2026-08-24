const inrFmt = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

export const inr = (n: number) => `₹${inrFmt.format(n)}`;

export const discountPct = (price: number, mrp?: number) =>
  mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

export function generateOrderId() {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `SS${rand}`;
}

export function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function addDays(ts: number, days: number) {
  return ts + days * 24 * 60 * 60 * 1000;
}
