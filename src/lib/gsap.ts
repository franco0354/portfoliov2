import type { gsap as GSAP } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextType } from "gsap/SplitText";

export type GsapBundle = {
  gsap: typeof GSAP;
  ScrollTrigger: typeof ScrollTriggerType;
  SplitText: typeof SplitTextType;
};

let bundle: Promise<GsapBundle> | null = null;
let scrollReady: Promise<void> | null = null;
const listeners = new Set<(b: GsapBundle) => void>();

/**
 * Resolves once the user begins scrolling (or immediately if already scrolled
 * or deep-linked to a hash). Keeps GSAP parsing and SplitText measurements off
 * the critical initial load window for fast mobile TBT/INP.
 */
export function waitForScrollIntent(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.scrollY > 4 || window.location.hash) return Promise.resolve();

  scrollReady ??= new Promise<void>((resolve) => {
    const done = () => {
      window.removeEventListener("scroll", done);
      window.removeEventListener("wheel", done);
      window.removeEventListener("touchstart", done);
      window.removeEventListener("keydown", onKey);
      resolve();
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", "Space", "End", "Tab"].includes(e.code)) done();
    };
    window.addEventListener("scroll", done, { passive: true, once: true });
    window.addEventListener("wheel", done, { passive: true, once: true });
    window.addEventListener("touchstart", done, { passive: true, once: true });
    window.addEventListener("keydown", onKey, { passive: true });
  });
  return scrollReady;
}

/**
 * GSAP is kept out of the first-load bundle. The hero animates with CSS, so
 * nothing above the fold waits on this import. Plugins register once.
 */
export function loadGsap(): Promise<GsapBundle> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("loadGsap() is client-only"));
  }
  bundle ??= Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("gsap/SplitText"),
  ]).then(([g, st, sp]) => {
    g.gsap.registerPlugin(st.ScrollTrigger, sp.SplitText);
    g.gsap.defaults({ ease: "expo.out", duration: 0.8 });
    const b = { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger, SplitText: sp.SplitText };
    listeners.forEach((fn) => fn(b));
    listeners.clear();
    return b;
  });
  return bundle;
}

/** Run `fn` once GSAP is ready, without triggering the load yourself. */
export function onGsapReady(fn: (b: GsapBundle) => void) {
  if (bundle) {
    void bundle.then(fn);
  } else {
    listeners.add(fn);
  }
}
