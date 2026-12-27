"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import {
  Checkbox as CheckboxPrimitive,
  CheckboxIndicator as CheckboxIndicatorPrimitive,
  type CheckboxProps as CheckboxPrimitiveProps,
} from "@/components/ui/motion/checkbox";
import { cn } from "@/lib/utils";

const checkboxVariants = cva(
  "relative peer shrink-0 inline-flex items-center justify-center rounded-sm border border-line-strong bg-bg text-on-accent transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent-ink focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-45 data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=indeterminate]:border-accent data-[state=indeterminate]:bg-accent after:absolute after:-inset-3.5",
  {
    variants: {
      size: {
        default: "size-5",
        sm: "size-4",
        lg: "size-6",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const indicatorVariants = cva("", {
  variants: {
    size: {
      default: "size-3.5",
      sm: "size-3",
      lg: "size-4",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type CheckboxProps = CheckboxPrimitiveProps & VariantProps<typeof checkboxVariants>;

export function Checkbox({ className, size, children, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive className={cn(checkboxVariants({ size, className }))} {...props}>
      {children}
      <CheckboxIndicatorPrimitive className={cn(indicatorVariants({ size }))} />
    </CheckboxPrimitive>
  );
}
