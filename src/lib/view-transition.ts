/**
 * Tracks client-side route transitions so destination pages (such as case
 * studies) can time their post-landing reveal stagger without eagerly loading
 * GSAP on cold first-paint visits.
 */

let lastTransitionAt = 0;

export function markRouteTransition() {
  if (typeof performance === "undefined") return;
  lastTransitionAt = performance.now();
}

/** Returns ms elapsed since the last SPA route transition, or `Infinity` on cold load. */
export function msSinceRouteTransition(): number {
  if (!lastTransitionAt || typeof performance === "undefined") return Number.POSITIVE_INFINITY;
  return Math.max(0, performance.now() - lastTransitionAt);
}
