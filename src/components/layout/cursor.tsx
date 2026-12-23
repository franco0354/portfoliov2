"use client";

import { useEffect, useRef } from "react";
import { useUi } from "@/components/providers/ui-provider";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cssEase, durMs } from "@/lib/motion";
import { damp } from "@/lib/utils";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor-link]';

function resolveCursorLabel(target: Element | null): {
  label: string;
  overPlainInteractive: boolean;
} {
  if (!target) return { label: "", overPlainInteractive: false };
  const interactive = target.closest(INTERACTIVE_SELECTOR);
  const cursorEl = target.closest<HTMLElement>("[data-cursor]");

  // If hovering a plain link/button (e.g. external Live/Code) nested inside a
  // broader container like `[data-cursor="Drag"]`, suppress the ancestor label.
  if (interactive && cursorEl && interactive !== cursorEl && cursorEl.contains(interactive)) {
    return { label: "", overPlainInteractive: true };
  }

  const label = cursorEl?.dataset.cursor ?? "";
  return { label, overPlainInteractive: Boolean(interactive) && !label };
}

/**
 * Opt-in ambient cursor ring + smooth `data-cursor` label badge ("Drag",
 * "View →", "Zoom"). Driven via refs & rAF (zero React renders per frame),
 * never hides the native pointer, and transitions between labels cleanly via
 * dual cross-sliding slots. Disabled on touch and reduced motion.
 */
export function Cursor() {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const { cursorEnabled } = useUi();
  const active = fine && !reduced && cursorEnabled;

  const rootRef = useRef<HTMLDivElement>(null);
  const slotARef = useRef<HTMLSpanElement>(null);
  const slotBRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active) return;

    const root = rootRef.current;
    const slotA = slotARef.current;
    const slotB = slotBRef.current;
    if (!root || !slotA || !slotB) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let visible = false;
    let overPlainInteractive = false;
    let currentLabel = "";
    let activeSlot: 0 | 1 = 0;
    let last = performance.now();
    let frame = 0;
    const slots = [slotA, slotB] as const;

    const syncState = () => {
      const show = visible && (Boolean(currentLabel) || !overPlainInteractive);
      root.dataset.visible = show ? "true" : "false";
      root.dataset.mode = currentLabel ? "label" : "ring";
      root.style.willChange = show ? "transform" : "";
    };

    const setLabel = (next: string) => {
      if (next === currentLabel) return;
      const prev = currentLabel;
      currentLabel = next;

      if (!next) {
        syncState();
        return;
      }

      if (!prev) {
        // Entering a labeled zone fresh: populate active slot directly, let badge fade/scale in.
        const cur = slots[activeSlot];
        const other = slots[activeSlot === 0 ? 1 : 0];
        cur.getAnimations().forEach((a) => a.cancel());
        other.getAnimations().forEach((a) => a.cancel());
        cur.textContent = next;
        cur.style.opacity = "1";
        cur.style.transform = "translate3d(0, 0, 0)";
        other.textContent = "";
        other.style.opacity = "0";
        syncState();
        return;
      }

      // Cross-slide cleanly between two labels ("Drag" <-> "View ->").
      const outgoing = slots[activeSlot];
      const nextSlot: 0 | 1 = activeSlot === 0 ? 1 : 0;
      const incoming = slots[nextSlot];
      activeSlot = nextSlot;

      outgoing.getAnimations().forEach((a) => a.cancel());
      incoming.getAnimations().forEach((a) => a.cancel());

      incoming.textContent = next;
      incoming.style.opacity = "1";
      incoming.style.transform = "translate3d(0, 0, 0)";

      const outAnim = outgoing.animate(
        [
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
          { opacity: 0, transform: "translate3d(0, -6px, 0)" },
        ],
        {
          duration: durMs.micro,
          easing: cssEase.out,
          fill: "forwards",
        },
      );
      outAnim.onfinish = () => {
        outgoing.style.opacity = "0";
        outgoing.style.transform = "";
        outgoing.textContent = "";
        outAnim.cancel();
      };

      const inAnim = incoming.animate(
        [
          { opacity: 0, transform: "translate3d(0, 6px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ],
        {
          duration: durMs.mark,
          easing: cssEase.out,
          fill: "forwards",
        },
      );
      inAnim.onfinish = () => {
        incoming.style.opacity = "1";
        incoming.style.transform = "translate3d(0, 0, 0)";
        inAnim.cancel();
      };

      syncState();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        syncState();
      }
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const resolved = resolveCursorLabel(event.target as Element | null);
      const interactiveChanged = resolved.overPlainInteractive !== overPlainInteractive;
      overPlainInteractive = resolved.overPlainInteractive;
      if (resolved.label !== currentLabel) {
        setLabel(resolved.label);
      } else if (interactiveChanged) {
        syncState();
      }
    };

    const onLeave = () => {
      visible = false;
      currentLabel = "";
      syncState();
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
      slotA.getAnimations().forEach((a) => a.cancel());
      slotB.getAnimations().forEach((a) => a.cancel());
      root.style.willChange = "";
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
      data-mode="ring"
      className="cursor-root pointer-events-none fixed top-0 left-0 z-[90]"
    >
      <div className="cursor-ring" />
      <div className="cursor-badge">
        <span className="cursor-badge-stack">
          <span ref={slotARef} className="cursor-badge-slot" />
          <span ref={slotBRef} className="cursor-badge-slot" style={{ opacity: 0 }} />
        </span>
      </div>
    </div>
  );
}
