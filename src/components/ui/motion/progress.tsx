"use client";

import type { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { Progress as ProgressPrimitive } from "radix-ui";
import * as React from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";

type ProgressContextType = {
  value: number | null | undefined;
  max: number;
};

const [ProgressProvider, useProgress] = getStrictContext<ProgressContextType>("ProgressContext");

export type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root>;

export function Progress({ value, max = 100, ...props }: ProgressProps) {
  return (
    <ProgressProvider value={{ value, max }}>
      <ProgressPrimitive.Root data-slot="progress" value={value} max={max} {...props} />
    </ProgressProvider>
  );
}

export type ProgressIndicatorProps = Omit<
  React.ComponentProps<typeof ProgressPrimitive.Indicator>,
  "asChild"
> &
  HTMLMotionProps<"div">;

/**
 * Animates via `scaleX` (`transform` only — zero `width` layout animation).
 */
export function ProgressIndicator({ transition, style, ...props }: ProgressIndicatorProps) {
  const { value, max } = useProgress();
  const reduced = useReducedMotion();
  const ratio =
    value === null || value === undefined || max <= 0 ? 0 : Math.min(1, Math.max(0, value / max));

  return (
    <ProgressPrimitive.Indicator asChild>
      <m.div
        data-slot="progress-indicator"
        initial={false}
        animate={{ scaleX: ratio }}
        transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
        style={{
          transformOrigin: "left center",
          willChange: "transform",
          ...style,
        }}
        {...props}
      />
    </ProgressPrimitive.Indicator>
  );
}

export { useProgress, type ProgressContextType };
