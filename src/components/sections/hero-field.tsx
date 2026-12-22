"use client";

import { useEffect, useRef, useState } from "react";
import { DESKTOP, FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Host for the WebGL data field. A CSS dot grid with the same spacing shows
 * first. The shader chunk is fetched at idle, and only on desktop with a fine
 * pointer and no reduced-motion preference. Once it draws, it replaces the
 * poster with no visible jump.
 */
export function HeroField() {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fine = useMediaQuery(FINE_POINTER);
  const desktop = useMediaQuery(DESKTOP);
  const reduced = useReducedMotion();
  const [live, setLive] = useState(false);

  useEffect(() => {
    const host = ref.current?.parentElement;
    const canvas = canvasRef.current;
    if (!fine || !desktop || reduced || !host || !canvas) return;

    let cancelled = false;
    let dispose: (() => void) | null = null;
    let idle = 0;

    const start = () => {
      void import("@/lib/field-renderer").then(({ createField }) => {
        if (cancelled) return;
        dispose = createField(canvas, host, { onReady: () => setLive(true) });
      });
    };

    // Stay out of the way of the intro: wait for the curtain to clear.
    const delay = document.documentElement.hasAttribute("data-intro") ? 2200 : 400;
    const timeout = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(start, { timeout: 1500 });
      } else start();
    }, delay);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      if (idle) window.cancelIdleCallback(idle);
      dispose?.();
      setLive(false);
    };
  }, [fine, desktop, reduced]);

  return (
    <div
      ref={ref}
      aria-hidden
      data-live={live || undefined}
      className="hero-field pointer-events-none absolute inset-0 hidden lg:block"
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
