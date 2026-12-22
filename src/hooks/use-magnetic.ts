"use client";

import { useEffect, useRef } from "react";
import { clamp } from "@/lib/utils";
import { FINE_POINTER, useMediaQuery } from "./use-media-query";
import { useReducedMotion } from "./use-reduced-motion";

type Options = {
  /** Fraction of the pointer offset applied to the element. */
  strength?: number;
  /** Hard cap on the pull in px (brief: 8–12px). */
  max?: number;
};

/**
 * Magnetic pull toward the pointer. Writes `transform` directly (no React
 * re-renders) and only runs on fine pointers without reduced motion.
 */
export function useMagnetic<T extends HTMLElement>({ strength = 0.3, max = 10 }: Options = {}) {
  const ref = useRef<T>(null);
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;

    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = clamp((event.clientX - (rect.left + rect.width / 2)) * strength, -max, max);
      const y = clamp((event.clientY - (rect.top + rect.height / 2)) * strength, -max, max);
      el.style.transition = "transform 150ms var(--ease-out-expo)";
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };
    const leave = () => {
      el.style.transition = "transform 700ms var(--ease-out-expo)";
      el.style.transform = "translate3d(0, 0, 0)";
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.style.transform = "";
      el.style.transition = "";
    };
  }, [fine, reduced, strength, max]);

  return ref;
}
