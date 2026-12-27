"use client";

import type { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { Toggle as TogglePrimitive, ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import * as React from "react";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";
import {
  Highlight,
  HighlightItem,
  type HighlightItemProps,
  type ParentHighlightProps,
} from "./highlight";

/* ── Single Toggle ──────────────────────────────────────────────────────── */

export type ToggleProps = Omit<React.ComponentProps<typeof TogglePrimitive.Root>, "asChild"> &
  HTMLMotionProps<"button">;

export function Toggle(props: ToggleProps) {
  return (
    <TogglePrimitive.Root asChild {...props}>
      <m.button data-slot="toggle" {...props} />
    </TogglePrimitive.Root>
  );
}

/* ── ToggleGroup ────────────────────────────────────────────────────────── */

type ToggleGroupContextType = {
  value: string | string[] | undefined;
  type: "single" | "multiple";
};

const [ToggleGroupProvider, useToggleGroup] =
  getStrictContext<ToggleGroupContextType>("ToggleGroupContext");

export type ToggleGroupProps = React.ComponentProps<typeof ToggleGroupPrimitive.Root>;

export function ToggleGroup(props: ToggleGroupProps) {
  const [value, setValue] = useControlledState<string | string[] | undefined>({
    value: props.value,
    defaultValue: props.defaultValue,
    onChange: props.onValueChange as ((v: string | string[] | undefined) => void) | undefined,
  });

  return (
    <ToggleGroupProvider value={{ value, type: props.type }}>
      <ToggleGroupPrimitive.Root
        data-slot="toggle-group"
        {...props}
        onValueChange={setValue as never}
      />
    </ToggleGroupProvider>
  );
}

export type ToggleGroupHighlightProps = ParentHighlightProps;

/** Runs purely on `domAnimation` (`mode="parent"`, `useLayoutId={false}`). */
export function ToggleGroupHighlight({ transition, ...props }: ToggleGroupHighlightProps) {
  const { value, type } = useToggleGroup();
  const reduced = useReducedMotion();

  return (
    <Highlight
      data-slot="toggle-group-highlight"
      mode="parent"
      useLayoutId={false}
      controlledItems
      value={type === "single" && typeof value === "string" ? value : null}
      transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
      click={false}
      {...props}
    />
  );
}

export type ToggleGroupHighlightItemProps = HighlightItemProps & {
  value: string;
};

export function ToggleGroupHighlightItem(props: ToggleGroupHighlightItemProps) {
  return <HighlightItem data-slot="toggle-group-highlight-item" {...props} />;
}

export type ToggleGroupItemProps = Omit<
  React.ComponentProps<typeof ToggleGroupPrimitive.Item>,
  "asChild"
> &
  HTMLMotionProps<"button">;

export function ToggleGroupItem(props: ToggleGroupItemProps) {
  return (
    <ToggleGroupPrimitive.Item asChild {...props}>
      <m.button data-slot="toggle-group-item" {...props} />
    </ToggleGroupPrimitive.Item>
  );
}

export { useToggleGroup, type ToggleGroupContextType };
