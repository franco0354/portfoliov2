"use client";

import * as React from "react";
import { X } from "@/components/ui/icons";
import {
  Dialog as DialogPrimitive,
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  DialogFooter as DialogFooterPrimitive,
  DialogHeader as DialogHeaderPrimitive,
  DialogOverlay as DialogOverlayPrimitive,
  DialogPortal as DialogPortalPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
  type DialogCloseProps as DialogClosePrimitiveProps,
  type DialogContentProps as DialogContentPrimitiveProps,
  type DialogDescriptionProps as DialogDescriptionPrimitiveProps,
  type DialogFooterProps as DialogFooterPrimitiveProps,
  type DialogHeaderProps as DialogHeaderPrimitiveProps,
  type DialogOverlayProps as DialogOverlayPrimitiveProps,
  type DialogProps as DialogPrimitiveProps,
  type DialogTitleProps as DialogTitlePrimitiveProps,
  type DialogTriggerProps as DialogTriggerPrimitiveProps,
} from "@/components/ui/motion/dialog";
import { cn } from "@/lib/utils";

export type DialogProps = DialogPrimitiveProps;
export function Dialog(props: DialogProps) {
  return <DialogPrimitive {...props} />;
}

export type DialogTriggerProps = DialogTriggerPrimitiveProps;
export function DialogTrigger(props: DialogTriggerProps) {
  return <DialogTriggerPrimitive {...props} />;
}

export type DialogCloseProps = DialogClosePrimitiveProps;
export function DialogClose(props: DialogCloseProps) {
  return <DialogClosePrimitive {...props} />;
}

export type DialogOverlayProps = DialogOverlayPrimitiveProps;
export function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return (
    <DialogOverlayPrimitive
      className={cn("fixed inset-0 z-[100] bg-bg/85", className)}
      {...props}
    />
  );
}

export type DialogContentProps = DialogContentPrimitiveProps & {
  showCloseButton?: boolean;
};

export function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps) {
  return (
    <DialogPortalPrimitive>
      <DialogOverlay />
      <DialogContentPrimitive
        data-lenis-prevent
        className={cn(
          "fixed top-1/2 left-1/2 z-[101] grid max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto overscroll-contain rounded-sm border border-line-strong bg-surface p-6 text-fg outline-none",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogClosePrimitive
            aria-label="Close dialog"
            className="absolute top-3.5 right-3.5 inline-flex size-11 items-center justify-center rounded-sm border border-transparent text-muted transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:border-line-strong fine:hover:text-fg"
          >
            <X className="size-4" />
          </DialogClosePrimitive>
        )}
      </DialogContentPrimitive>
    </DialogPortalPrimitive>
  );
}

export type DialogHeaderProps = DialogHeaderPrimitiveProps;
export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <DialogHeaderPrimitive
      className={cn("flex flex-col gap-1.5 pr-10 text-left", className)}
      {...props}
    />
  );
}

export type DialogFooterProps = DialogFooterPrimitiveProps;
export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <DialogFooterPrimitive
      className={cn(
        "flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export type DialogTitleProps = DialogTitlePrimitiveProps;
export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogTitlePrimitive
      className={cn("font-display text-lead font-medium text-fg", className)}
      {...props}
    />
  );
}

export type DialogDescriptionProps = DialogDescriptionPrimitiveProps;
export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return <DialogDescriptionPrimitive className={cn("text-sm text-muted", className)} {...props} />;
}
