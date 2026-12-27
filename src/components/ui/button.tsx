"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import {
  FlipButton as FlipButtonPrimitive,
  FlipButtonBack as FlipButtonBackPrimitive,
  FlipButtonFront as FlipButtonFrontPrimitive,
  LiquidButton as LiquidButtonPrimitive,
  MotionButton,
  RippleButton as RippleButtonPrimitive,
  RippleButtonRipples,
  type FlipButtonProps as FlipButtonPrimitiveProps,
  type LiquidButtonProps as LiquidButtonPrimitiveProps,
  type MotionButtonProps,
  type RippleButtonProps as RippleButtonPrimitiveProps,
} from "@/components/ui/motion/button";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm border font-mono text-mono tracking-[0.08em] uppercase transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent-ink focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "border-fg bg-fg text-bg fine:hover:border-accent fine:hover:bg-accent fine:hover:text-on-accent",
        accent:
          "border-accent bg-accent text-on-accent fine:hover:bg-fg fine:hover:border-fg fine:hover:text-bg",
        outline:
          "border-line-strong bg-transparent text-fg fine:hover:border-fg fine:hover:bg-surface",
        surface: "border-line-strong bg-surface text-fg fine:hover:border-fg",
        ghost:
          "border-transparent bg-transparent text-muted fine:hover:bg-surface fine:hover:text-fg",
      },
      size: {
        default: "px-4 py-2.5",
        sm: "min-h-11 px-3 py-2",
        lg: "min-h-12 px-6 py-3",
        icon: "size-11 min-h-11 min-w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export type ButtonProps = MotionButtonProps & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <MotionButton
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export type FlipButtonProps = Omit<FlipButtonPrimitiveProps, "children"> &
  VariantProps<typeof buttonVariants> & {
    front: React.ReactNode;
    back: React.ReactNode;
  };

export function FlipButton({
  className,
  variant,
  size,
  front,
  back,
  asChild = false,
  ...props
}: FlipButtonProps) {
  if (asChild) {
    return (
      <FlipButtonPrimitive
        asChild
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        <span className="inline-grid place-items-center">
          <FlipButtonFrontPrimitive>{front}</FlipButtonFrontPrimitive>
          <FlipButtonBackPrimitive>{back}</FlipButtonBackPrimitive>
        </span>
      </FlipButtonPrimitive>
    );
  }

  return (
    <FlipButtonPrimitive className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <FlipButtonFrontPrimitive className="gap-2">{front}</FlipButtonFrontPrimitive>
      <FlipButtonBackPrimitive className="gap-2">{back}</FlipButtonBackPrimitive>
    </FlipButtonPrimitive>
  );
}

export { FlipButtonFrontPrimitive as FlipButtonFront, FlipButtonBackPrimitive as FlipButtonBack };

export type RippleButtonProps = Omit<RippleButtonPrimitiveProps, "asChild" | "children"> &
  VariantProps<typeof buttonVariants> & {
    rippleColor?: string;
    children?: React.ReactNode;
  };

export function RippleButton({
  className,
  variant = "outline",
  size,
  rippleColor,
  children,
  ...props
}: RippleButtonProps) {
  return (
    <RippleButtonPrimitive className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
      <RippleButtonRipples color={rippleColor} />
    </RippleButtonPrimitive>
  );
}

export type LiquidButtonProps = Omit<LiquidButtonPrimitiveProps, "asChild" | "children"> &
  VariantProps<typeof buttonVariants> & {
    children?: React.ReactNode;
  };

export function LiquidButton({
  className,
  variant = "outline",
  size,
  children,
  ...props
}: LiquidButtonProps) {
  return (
    <LiquidButtonPrimitive className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-[var(--dur-spring-snappy)] ease-[var(--ease-spring-snappy)] group-focus-visible/liquid:scale-y-100 fine:group-hover/liquid:scale-y-100"
      />
      <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-[var(--dur-micro)] group-focus-visible/liquid:text-on-accent fine:group-hover/liquid:text-on-accent">
        {children}
      </span>
    </LiquidButtonPrimitive>
  );
}
