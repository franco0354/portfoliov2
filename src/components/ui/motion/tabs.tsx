"use client";

import { AnimatePresence, type HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { Tabs as TabsPrimitive } from "radix-ui";
import * as React from "react";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  Highlight,
  HighlightItem,
  type HighlightItemProps,
  type HighlightProps,
  type ParentHighlightProps,
} from "./highlight";

type TabsContextType = {
  value: string | undefined;
  setValue: TabsProps["onValueChange"];
};

const [TabsProvider, useTabs] = getStrictContext<TabsContextType>("TabsContext");

export type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>;

export function Tabs(props: TabsProps) {
  const [value, setValue] = useControlledState({
    value: props.value,
    defaultValue: props.defaultValue,
    onChange: props.onValueChange,
  });

  return (
    <TabsProvider value={{ value, setValue }}>
      <TabsPrimitive.Root data-slot="tabs" {...props} onValueChange={setValue} />
    </TabsProvider>
  );
}

export type TabsHighlightProps =
  | (Omit<HighlightProps, "controlledItems" | "value"> & { mode?: "children" })
  | (ParentHighlightProps & { mode: "parent" });

export function TabsHighlight({ transition, useLayoutId = true, ...props }: TabsHighlightProps) {
  const { value } = useTabs();
  const reduced = useReducedMotion();

  return (
    <Highlight
      data-slot="tabs-highlight"
      controlledItems
      useLayoutId={useLayoutId}
      value={value ?? null}
      transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
      click={false}
      {...props}
    />
  );
}

export type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List>;

export function TabsList(props: TabsListProps) {
  return <TabsPrimitive.List data-slot="tabs-list" {...props} />;
}

export type TabsHighlightItemProps = HighlightItemProps & {
  value: string;
};

export function TabsHighlightItem(props: TabsHighlightItemProps) {
  return <HighlightItem data-slot="tabs-highlight-item" {...props} />;
}

export type TabsTriggerProps = React.ComponentProps<typeof TabsPrimitive.Trigger>;

export function TabsTrigger(props: TabsTriggerProps) {
  return <TabsPrimitive.Trigger data-slot="tabs-trigger" {...props} />;
}

export type TabsContentProps = Omit<React.ComponentProps<typeof TabsPrimitive.Content>, "asChild"> &
  HTMLMotionProps<"div">;

/**
 * Signal-adapted TabsContent: strips `filter: blur(...)`, animates only `opacity`
 * and subtle `y` (`spring.snappy`), and respects `forceMount` + `html:not(.js)` fallback.
 */
export function TabsContent({
  value,
  forceMount,
  transition,
  className,
  ...props
}: TabsContentProps) {
  const { value: activeValue } = useTabs();
  const reduced = useReducedMotion();
  const isActive = activeValue === value;

  if (forceMount) {
    return (
      <TabsPrimitive.Content asChild forceMount value={value}>
        <m.div
          data-slot="tabs-content"
          data-state={isActive ? "active" : "inactive"}
          hidden={!isActive}
          initial={false}
          animate={
            reduced
              ? { opacity: isActive ? 1 : 0 }
              : { opacity: isActive ? 1 : 0, y: isActive ? 0 : 6 }
          }
          transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
          className={cn(className)}
          {...props}
        />
      </TabsPrimitive.Content>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <TabsPrimitive.Content asChild forceMount value={value}>
          <m.div
            key={value}
            data-slot="tabs-content"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
            className={cn(className)}
            {...props}
          />
        </TabsPrimitive.Content>
      )}
    </AnimatePresence>
  );
}

export { useTabs, type TabsContextType };
