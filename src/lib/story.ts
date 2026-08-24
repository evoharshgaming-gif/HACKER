/**
 * Shared mutable animation state — written by scroll/pointer handlers,
 * read every frame by 3D scenes. Kept outside React to avoid re-renders.
 */
export const story = {
  /** 0 → 1 progress through the pinned hero scroll story */
  progress: 0,
  /** normalized pointer -1..1 */
  pointer: { x: 0, y: 0 },
  /** viewport size, updated on resize */
  viewport: { w: 1, h: 1 },
};

/** clamp 0..1 */
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** 0→1 progress of `p` within segment [a,b], smoothed */
export function seg(p: number, a: number, b: number) {
  const t = clamp01((p - a) / (b - a));
  return t * t * (3 - 2 * t); // smoothstep
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
