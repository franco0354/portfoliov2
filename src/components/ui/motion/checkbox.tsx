"use client";

import type { HTMLMotionProps, SVGMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import * as React from "react";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";

type CheckboxContextType = {
  isChecked: boolean | "indeterminate";
  setIsChecked: (checked: boolean | "indeterminate") => void;
};

const [CheckboxProvider, useCheckbox] = getStrictContext<CheckboxContextType>("CheckboxContext");

export type CheckboxProps = Omit<React.ComponentProps<typeof CheckboxPrimitive.Root>, "asChild"> &
  HTMLMotionProps<"button">;

export function Checkbox({ checked, defaultChecked, onCheckedChange, ...props }: CheckboxProps) {
  const [isChecked, setIsChecked] = useControlledState<boolean | "indeterminate">({
    value: checked,
    defaultValue: defaultChecked ?? false,
    onChange: onCheckedChange,
  });

  return (
    <CheckboxProvider value={{ isChecked, setIsChecked }}>
      <CheckboxPrimitive.Root
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={setIsChecked}
        asChild
      >
        <m.button data-slot="checkbox" {...props} />
      </CheckboxPrimitive.Root>
    </CheckboxProvider>
  );
}

export type CheckboxIndicatorProps = SVGMotionProps<SVGSVGElement>;

export function CheckboxIndicator(props: CheckboxIndicatorProps) {
  const { isChecked } = useCheckbox();
  const reduced = useReducedMotion();

  return (
    <CheckboxPrimitive.Indicator forceMount asChild>
      <m.svg
        data-slot="checkbox-indicator"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        aria-hidden="true"
        initial={false}
        animate={isChecked ? { opacity: 1 } : { opacity: 0 }}
        transition={reduced ? reducedTransition : spring.snappy}
        {...props}
      >
        {isChecked === "indeterminate" ? (
          <m.path
            d="M3.5 8h9"
            initial={false}
            animate={{ pathLength: isChecked ? 1 : 0 }}
            transition={reduced ? { duration: 0 } : spring.snappy}
          />
        ) : (
          <m.path
            d="M3 8.5 6.5 12 13 4.5"
            initial={false}
            animate={{ pathLength: isChecked === true ? 1 : 0 }}
            transition={reduced ? { duration: 0 } : spring.snappy}
          />
        )}
      </m.svg>
    </CheckboxPrimitive.Indicator>
  );
}

export { useCheckbox, type CheckboxContextType };
