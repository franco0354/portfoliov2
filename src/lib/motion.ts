/**
 * Motion tokens, mirrored in src/styles/tokens.css. One source of truth for
 * every JS-driven animation (GSAP, Motion, Lenis).
 */

export const ease = {
  /** Reveals ("expo-out") */
  out: [0.22, 1, 0.36, 1] as const,
  /** Transitions, curtains, view transitions */
  inOut: [0.65, 0, 0.35, 1] as const,
} as const;

/** GSAP accepts CustomEase strings; these are the cubic-bezier equivalents. */
export const gsapEase = {
  out: "expo.out",
  inOut: "power3.inOut",
} as const;

/** Durations in seconds */
export const dur = {
  micro: 0.2,
  reduced: 0.2,
  mark: 0.3,
  counter: 0.36,
  row: 0.4,
  toggle: 0.44,
  vtTheme: 0.45,
  rowReveal: 0.6,
  vt: 0.65,
  hairline: 0.75,
  reveal: 0.8,
  clip: 0.85,
  hero: 1.2,
} as const;

export const stagger = 0.06;
export const staggerRow = 0.048;

export const lenisOptions = {
  lerp: 0.1,
  wheelMultiplier: 1,
  smoothWheel: true,
  syncTouch: false,
} as const;
