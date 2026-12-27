"use client";

import * as React from "react";
import {
  Tooltip as TooltipPrimitive,
  TooltipContent as TooltipContentPrimitive,
  TooltipPortal as TooltipPortalPrimitive,
  TooltipProvider as TooltipProviderPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
  type TooltipContentProps as TooltipContentPrimitiveProps,
  type TooltipProps as TooltipPrimitiveProps,
  type TooltipProviderProps as TooltipProviderPrimitiveProps,
  type TooltipTriggerProps as TooltipTriggerPrimitiveProps,
} from "@/components/ui/motion/tooltip";
import { cn } from "@/lib/utils";

export type TooltipProviderProps = TooltipProviderPrimitiveProps;
export function TooltipProvider({ delayDuration = 250, ...props }: TooltipProviderProps) {
  return <TooltipProviderPrimitive delayDuration={delayDuration} {...props} />;
}

export type TooltipProps = TooltipPrimitiveProps;
export function Tooltip(props: TooltipProps) {
  return <TooltipPrimitive {...props} />;
}

export type TooltipTriggerProps = TooltipTriggerPrimitiveProps;
export function TooltipTrigger(props: TooltipTriggerProps) {
  return <TooltipTriggerPrimitive {...props} />;
}

export type TooltipContentProps = TooltipContentPrimitiveProps;
export function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPortalPrimitive>
      <TooltipContentPrimitive
        sideOffset={sideOffset}
        className={cn(
          "z-[110] w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) rounded-sm border border-line-strong bg-surface px-2.5 py-1.5 label-mono text-balance text-fg",
          className,
        )}
        {...props}
      >
        {children}
      </TooltipContentPrimitive>
    </TooltipPortalPrimitive>
  );
}
