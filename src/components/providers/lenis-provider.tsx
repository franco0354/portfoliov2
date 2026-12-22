"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { onGsapReady } from "@/lib/gsap";
import { lenisOptions } from "@/lib/motion";

export const LenisContext = createContext<Lenis | null>(null);

/**
 * Smooth scroll. Skipped entirely under prefers-reduced-motion (native scroll).
 * Once GSAP loads, ScrollTrigger is synced to Lenis.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const firstPath = useRef(true);

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({ ...lenisOptions, autoRaf: true });
    setLenis(instance);
    onGsapReady(({ ScrollTrigger }) => {
      instance.on("scroll", ScrollTrigger.update);
    });
    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  // After a client navigation, reset Lenis' internal target so it doesn't
  // animate from the previous page's scroll position.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
