"use client";

import type { EmblaCarouselType } from "embla-carousel";
import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { clamp } from "@/lib/utils";

type Options = {
  /** Scale floor for non-active slides (1 -> minScale). */
  minScale?: number;
  /** Opacity floor for non-active slides (1 -> minOpacity). */
  minOpacity?: number;
  /** Horizontal parallax shift inside each slide image (in percent). */
  parallax?: number;
};

/**
 * Drives per-slide scale, opacity, horizontal inner-image parallax and the
 * hairline progress fill directly from Embla's scroll event (zero React
 * re-renders per frame). Respects prefers-reduced-motion.
 */
export function useCarouselTween(
  api: EmblaCarouselType | undefined,
  count: number,
  { minScale = 0.94, minOpacity = 0.48, parallax = 10 }: Options = {},
) {
  const reduced = useReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);

  const apply = useCallback(
    (embla: EmblaCarouselType) => {
      const progress = clamp(embla.scrollProgress(), 0, 1);

      if (progressRef.current && count > 0) {
        const minFill = 1 / count;
        const fill = minFill + progress * (1 - minFill);
        progressRef.current.style.transform = `scaleX(${fill.toFixed(4)})`;
      }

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
            card.style.transform = `scale(${scale.toFixed(4)})`;
          }
        }

        // Dim only the image frame on non-active slides so text metadata keeps
        // full WCAG 2.2 AA contrast at all times.
        if (frame) {
          if (reduced) {
            frame.style.opacity = "";
          } else {
            const opacity = clamp(1 - abs * 1.25, minOpacity, 1);
            frame.style.opacity = opacity.toFixed(4);
          }
        }

        if (media) {
          if (reduced) {
            media.style.transform = "";
          } else {
            const shift = clamp(diff * -parallax * 2.2, -parallax, parallax);
            media.style.transform = `translate3d(${shift.toFixed(2)}%, 0, 0)`;
          }
        }
      });
    },
    [count, minOpacity, minScale, parallax, reduced],
  );

  useEffect(() => {
    if (!api) return;
    apply(api);
    api.on("scroll", apply);
    api.on("reInit", apply);
    api.on("select", apply);
    return () => {
      api.off("scroll", apply);
      api.off("reInit", apply);
      api.off("select", apply);
    };
  }, [api, apply]);

  return { progressRef };
}
