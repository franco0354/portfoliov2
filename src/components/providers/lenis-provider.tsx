"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useEffect, useRef, useState } from "react";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { onGsapReady } from "@/lib/gsap";
import { lenisOptions } from "@/lib/motion";

export const LenisContext = createContext<Lenis | null>(null);

/**
 * Smooth scroll for fine-pointer devices only (`syncTouch` is false, so touch
 * devices always use native scrolling and never pay Lenis' bundle or rAF cost).
 * Loaded lazily after hydration and disabled under prefers-reduced-motion.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const firstPath = useRef(true);

  useEffect(() => {
    if (!fine || reduced) return;

    let cancelled = false;
    let instance: Lenis | null = null;

    void import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;
      instance = new LenisCtor({ ...lenisOptions, autoRaf: true });
      setLenis(instance);
      onGsapReady(({ ScrollTrigger }) => {
        instance?.on("scroll", ScrollTrigger.update);
      });
    });

    return () => {
      cancelled = true;
      instance?.destroy();
      setLenis(null);
    };
  }, [fine, reduced]);

  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
    const frame = requestAnimationFrame(() => {
      onGsapReady(({ ScrollTrigger }) => ScrollTrigger.refresh());
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
