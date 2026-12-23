"use client";

import { useEffect, useRef } from "react";
import { useUi } from "@/components/providers/ui-provider";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { damp } from "@/lib/utils";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor-link]';

/**
 * Opt-in ambient cursor ring (disabled by default so visitors get the native
 * system cursor). When enabled via ⌘K / Ctrl K, renders a small hollow ring
 * that never hides the native pointer and fades out over interactive elements
 * so it never covers button or link text. Disabled on touch and reduced motion.
 */
export function Cursor() {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const { cursorEnabled } = useUi();
  const active = fine && !reduced && cursorEnabled;

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    const root = rootRef.current;
    if (!root) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let visible = false;
    let overInteractive = false;
    let last = performance.now();
    let frame = 0;

    const syncVisibility = () => {
      root.dataset.visible = visible && !overInteractive ? "true" : "false";
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        syncVisibility();
      }
    };

    const onOver = (event: PointerEvent) => {
      const el = event.target as Element | null;
      const nextInteractive = Boolean(el?.closest(INTERACTIVE_SELECTOR));
      if (nextInteractive !== overInteractive) {
        overInteractive = nextInteractive;
        syncVisibility();
      }
    };

    const onLeave = () => {
      visible = false;
      syncVisibility();
    };
    const onDown = () => (root.dataset.pressed = "true");
    const onUp = () => (root.dataset.pressed = "false");

    const loop = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const k = damp(0.32, dt);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      root.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-visible="false"
      className="cursor-root pointer-events-none fixed top-0 left-0 z-[90]"
    >
      <div className="cursor-ring" />
    </div>
  );
}
