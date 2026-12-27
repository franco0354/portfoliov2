"use client";

import * as React from "react";
import { X } from "@/components/ui/icons";
import {
  Sheet as SheetPrimitive,
  SheetClose as SheetClosePrimitive,
  SheetContent as SheetContentPrimitive,
  SheetDescription as SheetDescriptionPrimitive,
  SheetFooter as SheetFooterPrimitive,
  SheetHeader as SheetHeaderPrimitive,
  SheetOverlay as SheetOverlayPrimitive,
  SheetPortal as SheetPortalPrimitive,
  SheetTitle as SheetTitlePrimitive,
  SheetTrigger as SheetTriggerPrimitive,
  type SheetCloseProps as SheetClosePrimitiveProps,
  type SheetContentProps as SheetContentPrimitiveProps,
  type SheetDescriptionProps as SheetDescriptionPrimitiveProps,
  type SheetFooterProps as SheetFooterPrimitiveProps,
  type SheetHeaderProps as SheetHeaderPrimitiveProps,
  type SheetOverlayProps as SheetOverlayPrimitiveProps,
  type SheetProps as SheetPrimitiveProps,
  type SheetTitleProps as SheetTitlePrimitiveProps,
  type SheetTriggerProps as SheetTriggerPrimitiveProps,
} from "@/components/ui/motion/sheet";
import { cn } from "@/lib/utils";

export type SheetProps = SheetPrimitiveProps;
export function Sheet(props: SheetProps) {
  return <SheetPrimitive {...props} />;
}

export type SheetTriggerProps = SheetTriggerPrimitiveProps;
export function SheetTrigger(props: SheetTriggerProps) {
  return <SheetTriggerPrimitive {...props} />;
}

export type SheetCloseProps = SheetClosePrimitiveProps;
export function SheetClose(props: SheetCloseProps) {
  return <SheetClosePrimitive {...props} />;
}

export type SheetOverlayProps = SheetOverlayPrimitiveProps;
export function SheetOverlay({ className, ...props }: SheetOverlayProps) {
  return (
    <SheetOverlayPrimitive className={cn("fixed inset-0 z-[90] bg-bg/80", className)} {...props} />
  );
}

export type SheetContentProps = SheetContentPrimitiveProps & {
  showCloseButton?: boolean;
};

export function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  return (
    <SheetPortalPrimitive>
      <SheetOverlay />
      <SheetContentPrimitive
        side={side}
        data-lenis-prevent
        className={cn(
          "fixed z-[95] flex flex-col gap-4 bg-bg text-fg outline-none",
          side === "right" && "h-full w-full max-w-sm border-l border-line-strong",
          side === "left" && "h-full w-full max-w-sm border-r border-line-strong",
          side === "top" && "max-h-[85dvh] w-full border-b border-line-strong",
          side === "bottom" && "max-h-[85dvh] w-full border-t border-line-strong",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetClosePrimitive
            aria-label="Close menu"
            className="absolute top-3 right-4 inline-flex size-11 items-center justify-center rounded-sm border border-transparent text-muted transition-colors outline-none focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:border-line-strong fine:hover:text-fg"
          >
            <X className="size-4" />
          </SheetClosePrimitive>
        )}
      </SheetContentPrimitive>
    </SheetPortalPrimitive>
  );
}

export type SheetHeaderProps = SheetHeaderPrimitiveProps;
export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <SheetHeaderPrimitive
      className={cn("flex flex-col gap-1.5 border-b border-line p-4 pr-14", className)}
      {...props}
    />
  );
}

export type SheetFooterProps = SheetFooterPrimitiveProps;
export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <SheetFooterPrimitive
      className={cn("mt-auto flex flex-col gap-2 border-t border-line p-4", className)}
      {...props}
    />
  );
}

export type SheetTitleProps = SheetTitlePrimitiveProps;
export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <SheetTitlePrimitive
      className={cn("font-display text-lead font-medium text-fg", className)}
      {...props}
    />
  );
}

export type SheetDescriptionProps = SheetDescriptionPrimitiveProps;
export function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return <SheetDescriptionPrimitive className={cn("text-sm text-muted", className)} {...props} />;
}
