"use client";

import * as React from "react";
import {
  Progress as ProgressPrimitive,
  ProgressIndicator as ProgressIndicatorPrimitive,
  type ProgressProps as ProgressPrimitiveProps,
} from "@/components/ui/motion/progress";
import { cn } from "@/lib/utils";

export type ProgressProps = ProgressPrimitiveProps & {
  indicatorClassName?: string;
};

export function Progress({ className, indicatorClassName, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive
      className={cn("relative h-px w-full overflow-hidden bg-line", className)}
      {...props}
    >
      <ProgressIndicatorPrimitive className={cn("h-full w-full bg-accent", indicatorClassName)} />
    </ProgressPrimitive>
  );
}
