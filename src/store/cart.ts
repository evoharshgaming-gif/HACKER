import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getProduct, type Product } from '../data/products';
import { generateOrderId } from '../lib/format';

export interface CartItem {
  productId: string;
  color: string;
  qty: number;
}

export interface Address {
  name: string;
  phone: string;
  house: string;
  street: string;
  city: string;
  state: string;
  pin: string;
}

export interface Order {
  id: string;
  placedAt: number;
  items: { productId: string; name: string; qty: number; price: number; image: string }[];
  address: Address;
  delivery: 'standard' | 'express';
  payment: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}

interface CartState {
  items: CartItem[];
  orders: Order[];
  lastOrderId: string | null;
  add: (product: Product, color?: string, qty?: number) => void;
  remove: (productId: string, color: string) => void;
  setQty: (productId: string, color: string, qty: number) => void;
  clear: () => void;
  placeOrder: (args: {
    address: Address;
    delivery: 'standard' | 'express';
    payment: string;
  }) => Order;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      orders: [],
      lastOrderId: null,

      add: (product, color, qty = 1) =>
        set((s) => {
          const c = color ?? product.colors[0]?.name ?? 'Default';
          const existing = s.items.find((i) => i.productId === product.id && i.color === c);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.productId === product.id && i.color === c ? { ...i, qty: i.qty + qty } : i,
              ),
            };
          }
          return { items: [...s.items, { productId: product.id, color: c, qty }] };
        }),

      remove: (productId, color) =>
        set((s) => ({ items: s.items.filter((i) => !(i.productId === productId && i.color === color)) })),

      setQty: (productId, color, qty) =>
        set((s) => ({
          items:
            qty <= 0
              ? s.items.filter((i) => !(i.productId === productId && i.color === color))
              : s.items.map((i) =>
                  i.productId === productId && i.color === color ? { ...i, qty } : i,
                ),
        })),

      clear: () => set({ items: [] }),

      placeOrder: ({ address, delivery, payment }) => {
        const { items } = get();
        const detailed = items
          .map((i) => {
            const p = getProduct(i.productId);
            return p ? { productId: p.id, name: p.name, qty: i.qty, price: p.price, image: p.image } : null;
          })
          .filter(Boolean) as Order['items'];
        const subtotal = detailed.reduce((a, i) => a + i.price * i.qty, 0);
        const discount = subtotal >= 999 ? Math.round(subtotal * 0.1) : 0;
        const deliveryFee = delivery === 'express' ? 99 : subtotal - discount >= 499 ? 0 : 40;
        const order: Order = {
          id: generateOrderId(),
          placedAt: Date.now(),
          items: detailed,
          address,
          delivery,
          payment,
          subtotal,
          discount,
          deliveryFee,
          total: subtotal - discount + deliveryFee,
        };
        set((s) => ({ orders: [order, ...s.orders], lastOrderId: order.id, items: [] }));
        return order;
      },
    }),
    {
      name: 'sharma-stationery-cart',
      partialize: (s) => ({ items: s.items, orders: s.orders, lastOrderId: s.lastOrderId }),
    },
  ),
);

export const cartCount = (items: CartItem[]) => items.reduce((a, i) => a + i.qty, 0);

export function cartTotals(items: CartItem[], delivery: 'standard' | 'express' = 'standard') {
  const subtotal = items.reduce((a, i) => {
    const p = getProduct(i.productId);
    return a + (p ? p.price * i.qty : 0);
  }, 0);
  const discount = subtotal >= 999 ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = items.length === 0 ? 0 : delivery === 'express' ? 99 : subtotal - discount >= 499 ? 0 : 40;
  const total = subtotal - discount + deliveryFee;
  return { subtotal, discount, deliveryFee, total };
}
