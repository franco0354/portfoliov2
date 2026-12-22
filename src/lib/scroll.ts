import type Lenis from "lenis";
import { ease } from "./motion";

const [x1, y1, x2, y2] = ease.inOut;

/** Cubic-bezier evaluator for Lenis' `easing` option (t → progress). */
function bezier(t: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  // Newton-Raphson: solve x(u) = t, then evaluate y(u).
  let u = t;
  for (let i = 0; i < 6; i++) {
    const x = ((ax * u + bx) * u + cx) * u - t;
    const dx = (3 * ax * u + 2 * bx) * u + cx;
    if (Math.abs(dx) < 1e-6) break;
    u -= x / dx;
  }
  return ((ay * u + by) * u + cy) * u;
}

/**
 * Scroll to a section by id, then move focus to it so keyboard and screen
 * reader users land where sighted users do. Updates the URL hash.
 */
export function scrollToId(id: string, lenis: Lenis | null, reduced: boolean) {
  const target = document.getElementById(id);
  if (!target) return false;

  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4, easing: bezier });
  } else {
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  if (window.location.hash !== `#${id}`) {
    window.history.pushState(null, "", `#${id}`);
  }
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  return true;
}

export function scrollToTop(lenis: Lenis | null, reduced: boolean) {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.6, easing: bezier });
  } else {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }
  if (window.location.hash) {
    window.history.pushState(null, "", window.location.pathname);
  }
}
