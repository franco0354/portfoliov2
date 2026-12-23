"use client";

import type { EmblaCarouselType } from "embla-carousel";
import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { clamp, damp } from "@/lib/utils";

type Options = {
  /** Scale floor for non-active slides (1 -> minScale). */
  minScale?: number;
  /** Opacity floor for non-active slides (1 -> minOpacity). */
  minOpacity?: number;
  /** Horizontal parallax shift inside each slide image (in percent). */
  parallax?: number;
};

const SETTLE_EPSILON = 0.0005;
const PROGRESS_LERP = 0.22;

/**
 * Drives per-slide scale, opacity, optional inner-image parallax, and a lightly
 * lerped hairline progress fill directly from Embla's scroll events (zero React
 * re-renders per frame). The progress rAF loop starts only on change and stops
 * completely once settled. Respects prefers-reduced-motion.
 */
export function useCarouselTween(
  api: EmblaCarouselType | undefined,
  count: number,
  { minScale = 0.94, minOpacity = 0.48, parallax = 0 }: Options = {},
) {
  const reduced = useReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);

  const targetFillRef = useRef(count > 0 ? 1 / count : 1);
  const currentFillRef = useRef(count > 0 ? 1 / count : 1);
  const initializedRef = useRef(false);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);

  const stopProgressLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (progressRef.current) {
      progressRef.current.style.willChange = "";
    }
  }, []);

  const tickProgress = useCallback((now: number) => {
    const el = progressRef.current;
    if (!el) {
      rafRef.current = 0;
      return;
    }

    const dt = Math.min(now - lastTimeRef.current, 64);
    lastTimeRef.current = now;
    const k = damp(PROGRESS_LERP, dt);
    const target = targetFillRef.current;
    const next = currentFillRef.current + (target - currentFillRef.current) * k;

    if (Math.abs(target - next) <= SETTLE_EPSILON) {
      currentFillRef.current = target;
      el.style.transform = `scaleX(${target.toFixed(4)})`;
      el.style.willChange = "";
      rafRef.current = 0;
      return;
    }

    currentFillRef.current = next;
    el.style.transform = `scaleX(${next.toFixed(4)})`;
    rafRef.current = requestAnimationFrame(tickProgress);
  }, []);

  const updateProgress = useCallback(
    (progress: number) => {
      const el = progressRef.current;
      if (!el || count <= 0) return;

      const minFill = 1 / count;
      const target = minFill + progress * (1 - minFill);
      targetFillRef.current = target;

      if (reduced || !initializedRef.current) {
        initializedRef.current = true;
        currentFillRef.current = target;
        el.style.transform = `scaleX(${target.toFixed(4)})`;
        stopProgressLoop();
        return;
      }

      if (Math.abs(target - currentFillRef.current) <= SETTLE_EPSILON) {
        currentFillRef.current = target;
        el.style.transform = `scaleX(${target.toFixed(4)})`;
        return;
      }

      if (!rafRef.current) {
        el.style.willChange = "transform";
        lastTimeRef.current = performance.now();
        rafRef.current = requestAnimationFrame(tickProgress);
      }
    },
    [count, reduced, stopProgressLoop, tickProgress],
  );

  const apply = useCallback(
    (embla: EmblaCarouselType) => {
      const progress = clamp(embla.scrollProgress(), 0, 1);
      updateProgress(progress);

      const snaps = embla.scrollSnapList();
      const slides = embla.slideNodes();

      slides.forEach((slide, index) => {
        const card = slide.querySelector<HTMLElement>("[data-slide-card]");
        const frame = slide.querySelector<HTMLElement>("[data-slide-media]");
        const media = slide.querySelector<HTMLElement>("[data-slide-parallax]");
        const snap = snaps[index] ?? 0;
        const diff = snap - progress;
        const abs = Math.abs(diff);

        if (card) {
          if (reduced) {
            card.style.transform = "";
          } else {
            const scale = clamp(1 - abs * 0.22, minScale, 1);
            card.style.transform = scale >= 0.999 ? "" : `scale(${scale.toFixed(4)})`;
          }
        }

        // Dim only the image frame on non-active slides so text metadata keeps
        // full WCAG 2.2 AA contrast at all times.
        if (frame) {
          if (reduced) {
            frame.style.opacity = "";
          } else {
            const opacity = clamp(1 - abs * 1.25, minOpacity, 1);
            frame.style.opacity = opacity >= 0.999 ? "" : opacity.toFixed(4);
          }
        }

        if (media) {
          if (reduced || parallax === 0) {
            media.style.transform = "";
          } else {
            const shift = clamp(diff * -parallax * 2.2, -parallax, parallax);
            media.style.transform =
              Math.abs(shift) < 0.01 ? "" : `translate3d(${shift.toFixed(2)}%, 0, 0)`;
          }
        }
      });
    },
    [minOpacity, minScale, parallax, reduced, updateProgress],
  );

  useEffect(() => {
    if (!api) return;
    initializedRef.current = false;
    apply(api);
    api.on("scroll", apply);
    api.on("reInit", apply);
    api.on("select", apply);
    return () => {
      api.off("scroll", apply);
      api.off("reInit", apply);
      api.off("select", apply);
      stopProgressLoop();
    };
  }, [api, apply, stopProgressLoop]);

  return { progressRef };
}
