"use client";

import * as React from "react";
import {
  RadioGroup as RadioGroupPrimitive,
  RadioGroupIndicator as RadioGroupIndicatorPrimitive,
  RadioGroupItem as RadioGroupItemPrimitive,
  type RadioGroupItemProps as RadioGroupItemPrimitiveProps,
  type RadioGroupProps as RadioGroupPrimitiveProps,
} from "@/components/ui/motion/radio-group";
import { cn } from "@/lib/utils";

export type RadioGroupProps = RadioGroupPrimitiveProps;

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <RadioGroupPrimitive className={cn("grid gap-2", className)} {...props} />;
}

export type RadioGroupItemProps = RadioGroupItemPrimitiveProps;

export function RadioGroupItem({ className, ...props }: RadioGroupItemProps) {
  return (
    <RadioGroupItemPrimitive
      className={cn(
        "relative aspect-square size-5 shrink-0 cursor-pointer rounded-full border border-line-strong bg-bg text-accent transition-colors duration-[var(--dur-micro)] outline-none after:absolute after:-inset-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid disabled:cursor-not-allowed disabled:opacity-45 data-[state=checked]:border-accent",
        className,
      )}
      {...props}
    >
      <RadioGroupIndicatorPrimitive className="flex items-center justify-center">
        <span className="block size-2 rounded-full bg-accent" />
      </RadioGroupIndicatorPrimitive>
    </RadioGroupItemPrimitive>
  );
}
