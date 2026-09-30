import type { Variants } from "motion/react";

/** Shared easing + timing so every section moves with the same language. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const DURATION = { base: 0.65, fast: 0.4, slow: 0.85 } as const;

export const fadeUp = (distance = 30): Variants => ({
  hidden: { opacity: 0, y: distance },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
});

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
