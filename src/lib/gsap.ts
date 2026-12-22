import type { gsap as GSAP } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextType } from "gsap/SplitText";

export type GsapBundle = {
  gsap: typeof GSAP;
  ScrollTrigger: typeof ScrollTriggerType;
  SplitText: typeof SplitTextType;
};

let bundle: Promise<GsapBundle> | null = null;
const listeners = new Set<(b: GsapBundle) => void>();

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
