"use client";

import { useEffect, useState } from "react";
import { useUi } from "@/components/providers/ui-provider";
import { Progress } from "@/components/ui/progress";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { cn } from "@/lib/utils";

export interface ReadingProgressProps {
  targetSelector?: string;
  className?: string;
}

/**
 * Sticky 2px reading-progress hairline bar driven by rAF-throttled scroll
 * measurement. Docks under the header when visible and glides to `top-0` when
 * the header hides on downward scroll so it never floats mid-viewport over media.
 * Hidden automatically when JS is disabled via `data-requires-js`.
 */
export function ReadingProgress({ targetSelector, className }: ReadingProgressProps) {
  const [percent, setPercent] = useState(0);
  const { direction, atTop } = useScrollDirection();
  const reduced = useReducedMotion();
  const { paletteOpen } = useUi();
  const headerHidden = direction === "down" && !atTop && !paletteOpen && !reduced;

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const target = targetSelector ? document.querySelector<HTMLElement>(targetSelector) : null;

      if (target) {
        const rect = target.getBoundingClientRect();
        const total = Math.max(1, target.offsetHeight - window.innerHeight);
        const scrolled = Math.min(total, Math.max(0, -rect.top));
        setPercent((scrolled / total) * 100);
        return;
      }

      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      const scrolled = Math.min(total, Math.max(0, window.scrollY));
      setPercent((scrolled / total) * 100);
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [targetSelector]);

  return (
    <div
      data-requires-js
      data-print-hidden
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-40 transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)]",
        !headerHidden && "translate-y-[var(--header-h)]",
        className,
      )}
    >
      <Progress value={percent} aria-label="Reading progress" className="h-[2px] bg-transparent" />
    </div>
  );
}
