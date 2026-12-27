"use client";

import * as React from "react";
import {
  HoverCard as HoverCardPrimitive,
  HoverCardContent as HoverCardContentPrimitive,
  HoverCardPortal as HoverCardPortalPrimitive,
  HoverCardTrigger as HoverCardTriggerPrimitive,
  type HoverCardContentProps as HoverCardContentPrimitiveProps,
  type HoverCardProps as HoverCardPrimitiveProps,
  type HoverCardTriggerProps as HoverCardTriggerPrimitiveProps,
} from "@/components/ui/motion/hover-card";
import { cn } from "@/lib/utils";

export type HoverCardProps = HoverCardPrimitiveProps;
export function HoverCard(props: HoverCardProps) {
  return <HoverCardPrimitive {...props} />;
}

export type HoverCardTriggerProps = HoverCardTriggerPrimitiveProps;
export function HoverCardTrigger(props: HoverCardTriggerProps) {
  return <HoverCardTriggerPrimitive {...props} />;
}

export type HoverCardContentProps = HoverCardContentPrimitiveProps;
export function HoverCardContent({
  className,
  align = "center",
  sideOffset = 8,
  ...props
}: HoverCardContentProps) {
  return (
    <HoverCardPortalPrimitive>
      <HoverCardContentPrimitive
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-[85] w-72 origin-(--radix-hover-card-content-transform-origin) rounded-sm border border-line-strong bg-surface p-3 text-fg outline-none",
          className,
        )}
        {...props}
      />
    </HoverCardPortalPrimitive>
  );
}
