"use client";

import * as React from "react";
import {
  Switch as SwitchPrimitive,
  SwitchThumb as SwitchThumbPrimitive,
  type SwitchProps as SwitchPrimitiveProps,
} from "@/components/ui/motion/switch";
import { cn } from "@/lib/utils";

export type SwitchProps = SwitchPrimitiveProps;

/**
 * Signal-skinned Switch (`domAnimation`-safe `x` thumb).
 * Includes a >= 44px expanded hit target via `after:-inset-2.5` while keeping
 * a crisp compact 38×22px track.
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive
      className={cn(
        "peer relative inline-flex h-[22px] w-[38px] shrink-0 cursor-pointer items-center rounded-sm border border-line-strong bg-bg p-[2px] transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid disabled:cursor-not-allowed disabled:opacity-45",
        "data-[state=checked]:border-accent data-[state=checked]:bg-accent",
        "after:absolute after:-inset-x-1 after:-inset-y-3",
        className,
      )}
      {...props}
    >
      <SwitchThumbPrimitive
        travel={16}
        className={cn(
          "pointer-events-none block size-4 rounded-sm bg-fg transition-colors duration-[var(--dur-micro)]",
          "in-data-[state=checked]:bg-on-accent",
        )}
      />
    </SwitchPrimitive>
  );
}
