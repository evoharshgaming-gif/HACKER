/** Small shared UI atoms: icon set + star rating */

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.min(1, Math.max(0, rating - (i - 1)));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <svg viewBox="0 0 20 20" width={size} height={size} className="absolute inset-0 text-ink/15" fill="currentColor" aria-hidden>
              <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L10 14.9l-5.3 2.7 1.1-5.8L1.5 7.7l5.9-.8z" />
            </svg>
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 20 20" width={size} height={size} className="text-gold" fill="currentColor" aria-hidden>
                <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L10 14.9l-5.3 2.7 1.1-5.8L1.5 7.7l5.9-.8z" />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}

export const IconSearch = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </svg>
);

export const IconBag = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M6 7h12l1.2 13.2a1.5 1.5 0 0 1-1.5 1.8H6.3a1.5 1.5 0 0 1-1.5-1.8L6 7Z" />
    <path d="M9 9V6a3 3 0 0 1 6 0v3" />
  </svg>
);

export const IconUser = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
  </svg>
);

export const IconMenu = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);

export const IconClose = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IconArrow = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconPlus = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMinus = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
    <path d="M5 12h14" />
  </svg>
);

export const IconTrash = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1.5 1.5 0 0 0 1.5 1.5h7A1.5 1.5 0 0 0 17 20l1-13M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2" />
  </svg>
);

export const IconTruck = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M1.5 6.5h12v10h-12zM13.5 10h4.5l3.5 3.5v3h-8" />
    <circle cx="5.5" cy="17.5" r="1.8" />
    <circle cx="17.5" cy="17.5" r="1.8" />
  </svg>
);

export const IconCheck = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const IconHeart = ({ filled, className = 'h-4 w-4' }: { filled?: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M12 20.5C7 16.5 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.2-9 11.2Z" />
  </svg>
);

export const IconInstagram = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconFacebook = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.8h-2.6A4 4 0 0 0 10.5 7v1.5H8.5V12h2v9.2H14V12h2.4l.6-3.5H14Z" />
  </svg>
);

export const IconWhatsApp = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z" />
    <path d="M9 8.8c.6 2.6 3.2 5.2 5.8 5.8l1-1.5c.2-.3.7-.4 1-.2" />
  </svg>
);

export const IconShield = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M12 2.5 4.5 5.5v6c0 5 3.2 8.3 7.5 10 4.3-1.7 7.5-5 7.5-10v-6L12 2.5Z" />
    <path d="m8.8 12 2.2 2.2 4.2-4.4" />
  </svg>
);

export const IconReturn = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M3.5 8.5h13a4 4 0 0 1 0 8h-9" />
    <path d="m7.5 4.5-4 4 4 4" />
  </svg>
);

export const IconCash = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={className} aria-hidden>
    <rect x="2.5" y="6" width="19" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M6 9.5h.01M18 14.5h.01" />
  </svg>
);

/** Elegant line glyph per product type — used as a designed placeholder */
export function ProductGlyph({ kind, className = 'h-16 w-16' }: { kind: string; className?: string }) {
  const p = {
    fill: 'none' as const,
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
    viewBox: '0 0 24 24',
  };
  switch (kind) {
    case 'pencil':
      return (
        <svg {...p}>
          <path d="M4 20l1.2-4.5L16.5 4.2a2.1 2.1 0 0 1 3 3L8.2 18.5 4 20Z" />
          <path d="M14.5 6.2l3 3M5.2 15.5l3 3" />
        </svg>
      );
    case 'notebook':
    case 'diary':
    case 'drawingbook':
      return (
        <svg {...p}>
          <rect x="5" y="3.5" width="14" height="17" rx="2" />
          <path d="M8.5 3.5v17M12 8.5h4M12 12h4" />
        </svg>
      );
    case 'marker':
    case 'highlighter':
      return (
        <svg {...p}>
          <rect x="8" y="3" width="8" height="13" rx="2" />
          <path d="M9.5 19h5M10 6.5h4" />
        </svg>
      );
    case 'calculator':
      return (
        <svg {...p}>
          <rect x="5.5" y="3" width="13" height="18" rx="2.5" />
          <rect x="8" y="5.8" width="8" height="3.4" rx="1" />
          <path d="M8.2 12.5h.01M12 12.5h.01M15.8 12.5h.01M8.2 16h.01M12 16h.01M15.8 16h.01" />
        </svg>
      );
    case 'geometry':
    case 'ruler':
      return (
        <svg {...p}>
          <path d="M4 20L20 4v16H4Z" />
          <path d="M9.5 20v-3M13.5 20v-3M17.5 20v-3" />
        </svg>
      );
    case 'pencilbox':
    case 'giftset':
      return (
        <svg {...p}>
          <rect x="3" y="7.5" width="18" height="12" rx="2.5" />
          <path d="M3 12h18M12 7.5v4.5" />
        </svg>
      );
    case 'stapler':
      return (
        <svg {...p}>
          <path d="M4 17h16M4 17v-2.5L15 8.5h5v6" />
          <circle cx="15" cy="8.5" r="1" />
        </svg>
      );
    default: // pens
      return (
        <svg {...p}>
          <path d="M4.5 19.5l1-4L16 5a2.1 2.1 0 0 1 3 3L8.5 18.5l-4 1Z" />
          <path d="M14.5 6.5l3 3" />
        </svg>
      );
  }
}

/** Designed placeholder for products awaiting photography */
export function ImageFallback({ name, colorHex, kind }: { name: string; colorHex: string; kind: string }) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-3"
      style={{ background: `linear-gradient(140deg, ${colorHex}0d, ${colorHex}2b)` }}
      role="img"
      aria-label={name}
    >
      <span style={{ color: colorHex }} className="opacity-70">
        <ProductGlyph kind={kind} />
      </span>
      <span className="max-w-[75%] text-center text-[10px] font-extrabold uppercase tracking-[0.22em] text-ink/45">
        {name}
      </span>
    </div>
  );
}
