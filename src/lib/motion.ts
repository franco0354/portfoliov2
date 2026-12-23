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

/** CSS / Web Animations API easing strings mirroring `ease`. */
export const cssEase = {
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
} as const;

/** GSAP accepts CustomEase strings; these are the cubic-bezier equivalents. */
export const gsapEase = {
  out: "expo.out",
  inOut: "power3.inOut",
} as const;

/** Durations in seconds (GSAP / Motion). */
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

/** Durations in milliseconds (Web Animations API / timers), derived from `dur`. */
export const durMs = {
  micro: Math.round(dur.micro * 1000),
  reduced: Math.round(dur.reduced * 1000),
  mark: Math.round(dur.mark * 1000),
  counter: Math.round(dur.counter * 1000),
  row: Math.round(dur.row * 1000),
  toggle: Math.round(dur.toggle * 1000),
  vtTheme: Math.round(dur.vtTheme * 1000),
  rowReveal: Math.round(dur.rowReveal * 1000),
  vt: Math.round(dur.vt * 1000),
  hairline: Math.round(dur.hairline * 1000),
  reveal: Math.round(dur.reveal * 1000),
  clip: Math.round(dur.clip * 1000),
  hero: Math.round(dur.hero * 1000),
} as const;

export const stagger = 0.06;
export const staggerRow = 0.048;

export const lenisOptions = {
  lerp: 0.1,
  wheelMultiplier: 1,
  smoothWheel: true,
  syncTouch: false,
} as const;
