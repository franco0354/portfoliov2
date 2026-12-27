"use client";

import type { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { Switch as SwitchPrimitives } from "radix-ui";
import * as React from "react";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { spring } from "@/lib/motion";

type SwitchContextType = {
  isChecked: boolean;
  setIsChecked: (isChecked: boolean) => void;
};

const [SwitchProvider, useSwitch] = getStrictContext<SwitchContextType>("SwitchContext");

export type SwitchProps = Omit<React.ComponentProps<typeof SwitchPrimitives.Root>, "asChild"> &
  HTMLMotionProps<"button">;

export function Switch({ checked, defaultChecked, onCheckedChange, ...props }: SwitchProps) {
  const [isChecked, setIsChecked] = useControlledState({
    value: checked,
    defaultValue: defaultChecked ?? false,
    onChange: onCheckedChange,
  });

  return (
    <SwitchProvider value={{ isChecked: Boolean(isChecked), setIsChecked }}>
      <SwitchPrimitives.Root
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={setIsChecked}
        asChild
      >
        <m.button data-slot="switch" {...props} />
      </SwitchPrimitives.Root>
    </SwitchProvider>
  );
}

export type SwitchThumbProps = Omit<
  React.ComponentProps<typeof SwitchPrimitives.Thumb>,
  "asChild"
> &
  HTMLMotionProps<"span"> & {
    /** Horizontal travel in px when checked. Default: 16 */
    travel?: number;
  };

/**
 * Pure `domAnimation`-compatible thumb: animates `x` via `spring.snappy`
 * instead of `layout` (which would require `domMax`).
 */
export function SwitchThumb({ travel = 16, transition, ...props }: SwitchThumbProps) {
  const { isChecked } = useSwitch();
  const reduced = useReducedMotion();

  return (
    <SwitchPrimitives.Thumb asChild>
      <m.span
        data-slot="switch-thumb"
        initial={false}
        animate={{ x: isChecked ? travel : 0 }}
        transition={reduced ? { duration: 0 } : (transition ?? spring.snappy)}
        {...props}
      />
    </SwitchPrimitives.Thumb>
  );
}

export { useSwitch, type SwitchContextType };
