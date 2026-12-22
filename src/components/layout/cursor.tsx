"use client";

import { useEffect, useRef } from "react";
import { useUi } from "@/components/providers/ui-provider";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { damp } from "@/lib/utils";

type State = "default" | "link" | "label";

/**
 * Custom cursor: a small dot that becomes a ring over interactive elements and
 * an accent disc with a label over anything marked `data-cursor="View →"`.
 * Every frame writes the DOM directly, with no React renders. Disabled on touch,
 * under reduced motion, or via the ⌘K toggle.
 */
export function Cursor() {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const { cursorEnabled } = useUi();
  const active = fine && !reduced && cursorEnabled;

  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    document.documentElement.dataset.customCursor = active ? "on" : "off";
    if (!active) return;

    const root = rootRef.current;
    const labelEl = labelRef.current;
    if (!root || !labelEl) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let state: State = "default";
    let visible = false;
    let last = performance.now();
    let frame = 0;

    const setState = (next: State, label = "") => {
      if (next === state && labelEl.textContent === label) return;
      state = next;
      root.dataset.state = next;
      labelEl.textContent = label;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        root.dataset.visible = "true";
      }
    };

    const onOver = (event: PointerEvent) => {
      const el = event.target as Element | null;
      const labelled = el?.closest<HTMLElement>("[data-cursor]");
      if (labelled?.dataset.cursor) return setState("label", labelled.dataset.cursor);
      if (el?.closest("a, button, [role='button'], label, summary, [data-cursor-link]")) {
        return setState("link");
      }
      setState("default");
    };

    const onLeave = () => {
      visible = false;
      root.dataset.visible = "false";
    };
    const onDown = () => (root.dataset.pressed = "true");
    const onUp = () => (root.dataset.pressed = "false");

    const loop = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const k = damp(state === "label" ? 0.2 : 0.35, dt);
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
      data-state="default"
      data-visible="false"
      className="cursor-root pointer-events-none fixed top-0 left-0 z-[90]"
    >
      <div className="cursor-disc" />
      <span ref={labelRef} className="cursor-label label-mono" />
    </div>
  );
}
