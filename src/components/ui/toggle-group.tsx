"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import {
  Toggle as TogglePrimitive,
  ToggleGroup as ToggleGroupPrimitive,
  ToggleGroupHighlight as ToggleGroupHighlightPrimitive,
  ToggleGroupHighlightItem as ToggleGroupHighlightItemPrimitive,
  ToggleGroupItem as ToggleGroupItemPrimitive,
  type ToggleGroupItemProps as ToggleGroupItemPrimitiveProps,
  type ToggleGroupProps as ToggleGroupPrimitiveProps,
  type ToggleProps as TogglePrimitiveProps,
} from "@/components/ui/motion/toggle-group";
import { cn } from "@/lib/utils";

export const toggleVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm label-mono transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent-ink focus-visible:outline-offset-1 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent text-muted data-[state=on]:text-fg fine:hover:text-fg",
        outline:
          "border border-line-strong bg-transparent text-muted data-[state=on]:border-fg data-[state=on]:bg-surface data-[state=on]:text-fg fine:hover:text-fg",
      },
      size: {
        default: "px-3 py-1.5",
        sm: "px-2.5 py-1",
        lg: "px-4 py-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ToggleProps = TogglePrimitiveProps & VariantProps<typeof toggleVariants>;

export function Toggle({ className, variant, size, ...props }: ToggleProps) {
  return (
    <TogglePrimitive className={cn(toggleVariants({ variant, size, className }))} {...props} />
  );
}

export type ToggleGroupProps = ToggleGroupPrimitiveProps &
  VariantProps<typeof toggleVariants> & {
    highlightClassName?: string;
  };

export function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  highlightClassName,
  children,
  ...props
}: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive
      data-variant={variant}
      data-size={size}
      className={cn(
        "relative inline-flex w-fit items-center gap-0.5 rounded-sm border border-line bg-surface p-1",
        className,
      )}
      {...props}
    >
      {props.type === "single" ? (
        <ToggleGroupHighlightPrimitive
          containerClassName="inline-flex items-center gap-0.5"
          className={cn("rounded-sm bg-bg", highlightClassName)}
        >
          {children}
        </ToggleGroupHighlightPrimitive>
      ) : (
        children
      )}
    </ToggleGroupPrimitive>
  );
}

export type ToggleGroupItemProps = ToggleGroupItemPrimitiveProps &
  VariantProps<typeof toggleVariants>;

export function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: ToggleGroupItemProps) {
  return (
    <ToggleGroupHighlightItemPrimitive value={props.value} className="flex">
      <ToggleGroupItemPrimitive
        className={cn(
          toggleVariants({ variant, size }),
          "relative z-10 min-h-11 min-w-0 cursor-pointer border-0 px-3",
          className,
        )}
        {...props}
      >
        {children}
      </ToggleGroupItemPrimitive>
    </ToggleGroupHighlightItemPrimitive>
  );
}
