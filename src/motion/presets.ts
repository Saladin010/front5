import type { Transition } from 'framer-motion';

/**
 * Exact easing curve extracted from `_reference/motion.json` transitions[0]:
 * `cubic-bezier(0.44, 0, 0.56, 1)` over `0.4s`
 */
export const EASE_FRAMER_LINK = [0.44, 0, 0.56, 1] as const;

/**
 * Crisp deceleration curve for Framer appear & scroll reveals (`opacity: 0, translateY(20px)` -> settled).
 */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const TRANSITION_LINK: Transition = {
  duration: 0.4,
  ease: EASE_FRAMER_LINK,
};

export const TRANSITION_REVEAL: Transition = {
  duration: 0.7,
  ease: EASE_OUT_EXPO,
};

/**
 * Framer-style spring physics for UI reveals, floating bars, and interactive transitions.
 */
export const SPRING_CRISP: Transition = {
  type: 'spring',
  stiffness: 280,
  damping: 32,
  mass: 1,
};

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 180,
  damping: 28,
  mass: 1,
};

export const SPRING_HOVER: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
};

export const STAGGER = {
  fast: 0.06,
  base: 0.1,
  slow: 0.14,
} as const;

export const VIEWPORT = {
  once: { once: true, amount: 0.2 },
  eager: { once: true, amount: 0.1 },
} as const;

/**
 * Exact scroll-linked transform ranges observed in `_reference/motion.json`:
 * - `Scroll Video Media`: scale 1 -> ~0.93 over initial scroll
 * - `images` / `Highlights` parallax layers: subtle (-24..24), medium (-42..30), deep (-72..60)
 */
export const PARALLAX_RANGES = {
  heroVideoScale: [1, 0.93] as [number, number],
  subtleY: [-24, 24] as [number, number],
  mediumY: [-42, 30] as [number, number],
  deepY: [-72, 60] as [number, number],
} as const;
