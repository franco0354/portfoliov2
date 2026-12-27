"use client";

import * as React from "react";
import {
  Tabs as TabsPrimitive,
  TabsContent as TabsContentPrimitive,
  TabsHighlight as TabsHighlightPrimitive,
  TabsHighlightItem as TabsHighlightItemPrimitive,
  TabsList as TabsListPrimitive,
  TabsTrigger as TabsTriggerPrimitive,
  type TabsContentProps as TabsContentPrimitiveProps,
  type TabsListProps as TabsListPrimitiveProps,
  type TabsProps as TabsPrimitiveProps,
  type TabsTriggerProps as TabsTriggerPrimitiveProps,
} from "@/components/ui/motion/tabs";
import { cn } from "@/lib/utils";

export type TabsProps = TabsPrimitiveProps & {
  /** Reserved for API compatibility; Tabs runs purely on `domAnimation` GPU transforms. */
  withLayoutHighlight?: boolean;
};

export function Tabs({
  className,
  withLayoutHighlight: _withLayoutHighlight,
  ...props
}: TabsProps) {
  void _withLayoutHighlight;
  return <TabsPrimitive className={cn("flex flex-col gap-4", className)} {...props} />;
}

export type TabsListProps = TabsListPrimitiveProps & {
  useLayoutId?: boolean;
};

export function TabsList({
  className,
  useLayoutId: _useLayoutId,
  children,
  ...props
}: TabsListProps) {
  void _useLayoutId;
  return (
    <TabsHighlightPrimitive mode="parent" useLayoutId={false} className="rounded-sm bg-surface">
      <TabsListPrimitive
        className={cn(
          "inline-flex min-h-11 w-fit items-center gap-1 rounded-sm border border-line bg-bg p-1 text-muted",
          className,
        )}
        {...props}
      >
        {children}
      </TabsListPrimitive>
    </TabsHighlightPrimitive>
  );
}

export type TabsTriggerProps = TabsTriggerPrimitiveProps;

export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return (
    <TabsHighlightItemPrimitive value={props.value} className="flex">
      <TabsTriggerPrimitive
        className={cn(
          "relative z-10 inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm px-3 py-1.5 label-mono text-muted transition-colors duration-[var(--dur-micro)] outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-ink focus-visible:outline-solid disabled:pointer-events-none disabled:opacity-45 data-[state=active]:text-fg fine:hover:text-fg",
          className,
        )}
        {...props}
      />
    </TabsHighlightItemPrimitive>
  );
}

export type TabsContentProps = TabsContentPrimitiveProps;

export function TabsContent({ className, ...props }: TabsContentProps) {
  return <TabsContentPrimitive className={cn("flex-1 outline-none", className)} {...props} />;
}
