"use client";

import * as React from "react";
import { X } from "@/components/ui/icons";
import { MotionDrawer, type MotionDrawerProps } from "@/components/ui/motion/drawer";
import { cn } from "@/lib/utils";

export type DrawerProps = Omit<MotionDrawerProps, "side"> & {
  side?: "left" | "right";
  title?: React.ReactNode;
  showCloseButton?: boolean;
};

export function Drawer({
  side = "right",
  title,
  showCloseButton = true,
  children,
  className,
  onOpenChange,
  ...props
}: DrawerProps) {
  return (
    <MotionDrawer
      side={side}
      onOpenChange={onOpenChange}
      className={cn("bg-bg", className)}
      {...props}
    >
      {(title || showCloseButton) && (
        <div className="flex min-h-14 items-center justify-between gap-4 border-b border-line px-4">
          {title ? <span className="label-mono text-fg">{title}</span> : <span />}
          {showCloseButton && (
            <button
              type="button"
              aria-label="Close drawer"
              onClick={() => onOpenChange(false)}
              className="inline-flex size-11 items-center justify-center rounded-sm text-muted transition-colors outline-none focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:text-fg"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      )}
      <div
        data-lenis-prevent
        data-signal-scroll
        className="flex-1 overflow-y-auto overscroll-contain"
      >
        {children}
      </div>
    </MotionDrawer>
  );
}

export type BottomSheetProps = Omit<MotionDrawerProps, "side"> & {
  title?: React.ReactNode;
  showHandle?: boolean;
};

export function BottomSheet({
  title,
  showHandle = true,
  children,
  className,
  onOpenChange,
  ...props
}: BottomSheetProps) {
  return (
    <MotionDrawer
      side="bottom"
      onOpenChange={onOpenChange}
      className={cn("rounded-t-sm bg-surface", className)}
      {...props}
    >
      {showHandle && (
        <div className="flex justify-center pt-2.5 pb-1" aria-hidden>
          <span className="h-1 w-9 rounded-sm bg-line-strong" />
        </div>
      )}
      {title && (
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5">
          <span className="label-mono text-fg">{title}</span>
          <button
            type="button"
            aria-label="Close sheet"
            onClick={() => onOpenChange(false)}
            className="inline-flex size-11 items-center justify-center rounded-sm text-muted transition-colors outline-none focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:text-fg"
          >
            <X className="size-4" />
          </button>
        </div>
      )}
      <div data-lenis-prevent data-signal-scroll className="overflow-y-auto overscroll-contain p-4">
        {children}
      </div>
    </MotionDrawer>
  );
}
