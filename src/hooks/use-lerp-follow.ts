"use client";

import { useEffect, useRef } from "react";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { clamp, damp } from "@/lib/utils";

type Options = {
  /** Whether the follower should actively track the pointer. */
  active: boolean;
  /** Per-frame lerp base at 60fps. */
  lerp?: number;
  /** Offset from the pointer in px (default offsets preview to bottom-right). */
  offsetX?: number;
  offsetY?: number;
  /** Preview dimensions used to keep it inside the viewport. */
  width?: number;
  height?: number;
};

/**
 * Smoothly moves a fixed floating element toward the cursor using frame-rate
 * independent damping. Writes directly to `transform` (zero React renders).
 */
export function useLerpFollow<T extends HTMLElement>({
  active,
  lerp = 0.14,
  offsetX = 28,
  offsetY = -96,
  width = 340,
  height = 212,
}: Options) {
  const ref = useRef<T>(null);
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const target = useRef({ x: -1000, y: -1000 });
  const current = useRef({ x: -1000, y: -1000 });
  const hasPointer = useRef(false);

  // Track pointer position globally while enabled so the preview starts right at
  // the pointer when entering a row, rather than flying in from (0, 0).
  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nx = clamp(event.clientX + offsetX, 16, vw - width - 16);
      const ny = clamp(event.clientY + offsetY, 80, vh - height - 16);
      target.current.x = nx;
      target.current.y = ny;
      if (!hasPointer.current) {
        hasPointer.current = true;
        current.current.x = nx;
        current.current.y = ny;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, offsetX, offsetY, width, height]);

  // Run the rAF loop only while a row is hovered.
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !active || !el) return;

    // Snap near the target on first frame of visibility so it doesn't zip across
    // the screen from where the user hovered a minute ago.
    current.current.x = target.current.x;
    current.current.y = target.current.y;
    el.style.willChange = "transform";
    el.style.transform = `translate3d(${current.current.x.toFixed(1)}px, ${current.current.y.toFixed(1)}px, 0)`;

    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const k = damp(lerp, dt);
      current.current.x += (target.current.x - current.current.x) * k;
      current.current.y += (target.current.y - current.current.y) * k;
      el.style.transform = `translate3d(${current.current.x.toFixed(1)}px, ${current.current.y.toFixed(1)}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.style.willChange = "";
    };
  }, [enabled, active, lerp]);

  return { ref, enabled };
}
