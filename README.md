# Sharma Stationery — Premium 3D E-Commerce Experience

*Everything You Need. Best Quality.*

An immersive, production-grade 3D e-commerce storefront for an Indian stationery brand.
Apple-style product presentation meets a modern Indian stationery store.

## Stack

- **React 19 + TypeScript + Vite 6**
- **Three.js + React Three Fiber + drei** — all 3D is procedural (no external GLB downloads, zero asset loading risk); studio lighting is generated locally via drei `Lightformer`s (no network HDR)
- **GSAP + ScrollTrigger** — pinned 520vh cinematic scroll story
- **Tailwind CSS v4** — design system (cream / ink / burnt-orange / marigold)
- **Zustand (+persist)** — cart, orders, toasts
- **React Router v7**

## Experience flow

Loading screen → 3D hero with floating stationery → scroll-driven story (notebook opens →
showcase → lineup → categories) → category cards with live 3D scenes → shop with real
search/filters → 360° product viewer → fly-to-cart → 3D parcel checkout → cinematic
pack-and-ship animation → order confirmation with delivery scene → live order tracking.

## Run

```bash
npm install
npm run dev     # dev server
npm run build   # production build
```

## Notes

- Fully responsive with touch-adaptive 3D quality tiers; `prefers-reduced-motion` gets a static, fully usable experience
- 12 of the 18 product photos are AI-generated packshots in `public/products`; the rest show designed glyph placeholders
- Demo storefront: no real payments; cart/orders persist in localStorage
- Brand names belong to their owners; no affiliation implied
