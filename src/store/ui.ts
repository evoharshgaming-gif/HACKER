import { create } from 'zustand';
import type { Product } from '../data/products';

export interface Toast {
  id: number;
  title: string;
  body?: string;
  action?: { label: string; onClick: () => void };
}

export interface Fly {
  id: number;
  src: string;
  from: { x: number; y: number; w: number; h: number };
}

export const cartAnchor: { el: HTMLElement | null } = { el: null };

interface UIState {
  appReady: boolean;
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  quickView: Product | null;
  toasts: Toast[];
  flies: Fly[];
  cartPulse: number;
  setAppReady: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setQuickView: (p: Product | null) => void;
  pushToast: (t: Omit<Toast, 'id'>) => void;
  dismissToast: (id: number) => void;
  addFly: (fly: Omit<Fly, 'id'>) => number;
  removeFly: (id: number) => void;
  pulseCart: () => void;
}

let seq = 1;

export const useUI = create<UIState>((set) => ({
  appReady: false,
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  quickView: null,
  toasts: [],
  flies: [],
  cartPulse: 0,
  setAppReady: () => set({ appReady: true }),
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setQuickView: (quickView) => set({ quickView }),
  pushToast: (t) => {
    const id = seq++;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { ...t, id }] }));
    window.setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) }));
    }, 3200);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
  addFly: (fly) => {
    const id = seq++;
    set((s) => ({ flies: [...s.flies, { ...fly, id }] }));
    return id;
  },
  removeFly: (id) => set((s) => ({ flies: s.flies.filter((x) => x.id !== id) })),
  pulseCart: () => set((s) => ({ cartPulse: s.cartPulse + 1 })),
}));

/** Helper: trigger the fly-to-cart micro animation from any element */
export function flyToCart(srcImg: HTMLImageElement | HTMLDivElement) {
  const src = srcImg.getAttribute('src') ?? '';
  const r = srcImg.getBoundingClientRect();
  useUI.getState().addFly({
    src,
    from: { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height },
  });
}
