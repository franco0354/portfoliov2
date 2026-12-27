"use client";

import * as React from "react";
import {
  Popover as PopoverPrimitive,
  PopoverClose as PopoverClosePrimitive,
  PopoverContent as PopoverContentPrimitive,
  PopoverPortal as PopoverPortalPrimitive,
  PopoverTrigger as PopoverTriggerPrimitive,
  type PopoverCloseProps as PopoverClosePrimitiveProps,
  type PopoverContentProps as PopoverContentPrimitiveProps,
  type PopoverProps as PopoverPrimitiveProps,
  type PopoverTriggerProps as PopoverTriggerPrimitiveProps,
} from "@/components/ui/motion/popover";
import { cn } from "@/lib/utils";

export type PopoverProps = PopoverPrimitiveProps;
export function Popover(props: PopoverProps) {
  return <PopoverPrimitive {...props} />;
}

export type PopoverTriggerProps = PopoverTriggerPrimitiveProps;
export function PopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverTriggerPrimitive {...props} />;
}

export type PopoverContentProps = PopoverContentPrimitiveProps;
export function PopoverContent({
  className,
  align = "center",
  sideOffset = 8,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPortalPrimitive>
      <PopoverContentPrimitive
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-[85] w-72 origin-(--radix-popover-content-transform-origin) rounded-sm border border-line-strong bg-surface p-4 text-fg outline-none",
          className,
        )}
        {...props}
      />
    </PopoverPortalPrimitive>
  );
}

export type PopoverCloseProps = PopoverClosePrimitiveProps;
export function PopoverClose(props: PopoverCloseProps) {
  return <PopoverClosePrimitive {...props} />;
}
