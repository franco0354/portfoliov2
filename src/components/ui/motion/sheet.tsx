"use client";

import { AnimatePresence, type HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { Dialog as SheetPrimitive } from "radix-ui";
import * as React from "react";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";

type SheetContextType = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const [SheetProvider, useSheet] = getStrictContext<SheetContextType>("SheetContext");

export type SheetProps = React.ComponentProps<typeof SheetPrimitive.Root>;

export function Sheet(props: SheetProps) {
  const [isOpen, setIsOpen] = useControlledState({
    value: props.open,
    defaultValue: props.defaultOpen,
    onChange: props.onOpenChange,
  });

  return (
    <SheetProvider value={{ isOpen: Boolean(isOpen), setIsOpen }}>
      <SheetPrimitive.Root data-slot="sheet" {...props} onOpenChange={setIsOpen} />
    </SheetProvider>
  );
}

export type SheetTriggerProps = React.ComponentProps<typeof SheetPrimitive.Trigger>;

export function SheetTrigger(props: SheetTriggerProps) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

export type SheetCloseProps = React.ComponentProps<typeof SheetPrimitive.Close>;

export function SheetClose(props: SheetCloseProps) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

export type SheetPortalProps = React.ComponentProps<typeof SheetPrimitive.Portal>;

export function SheetPortal(props: SheetPortalProps) {
  const { isOpen } = useSheet();

  return (
    <AnimatePresence>
      {isOpen && <SheetPrimitive.Portal forceMount data-slot="sheet-portal" {...props} />}
    </AnimatePresence>
  );
}

export type SheetOverlayProps = Omit<
  React.ComponentProps<typeof SheetPrimitive.Overlay>,
  "asChild" | "forceMount"
> &
  HTMLMotionProps<"div">;

export function SheetOverlay({ transition, ...props }: SheetOverlayProps) {
  return (
    <SheetPrimitive.Overlay asChild forceMount>
      <m.div
        key="sheet-overlay"
        data-slot="sheet-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transition ?? reducedTransition}
        {...props}
      />
    </SheetPrimitive.Overlay>
  );
}

export type Side = "top" | "bottom" | "left" | "right";

export type SheetContentProps = Omit<
  React.ComponentProps<typeof SheetPrimitive.Content>,
  "asChild" | "forceMount"
> &
  HTMLMotionProps<"div"> & {
    side?: Side;
  };

export function SheetContent({
  side = "right",
  transition,
  style,
  children,
  ...props
}: SheetContentProps) {
  const reduced = useReducedMotion();
  const axis = side === "left" || side === "right" ? "x" : "y";

  const offscreen: Record<Side, { x?: string; y?: string; opacity: number }> = {
    right: { x: "100%", opacity: 0 },
    left: { x: "-100%", opacity: 0 },
    top: { y: "-100%", opacity: 0 },
    bottom: { y: "100%", opacity: 0 },
  };

  const positionStyle: Record<Side, React.CSSProperties> = {
    right: { insetBlock: 0, right: 0 },
    left: { insetBlock: 0, left: 0 },
    top: { insetInline: 0, top: 0 },
    bottom: { insetInline: 0, bottom: 0 },
  };

  return (
    <SheetPrimitive.Content asChild forceMount {...props}>
      <m.div
        key="sheet-content"
        data-slot="sheet-content"
        data-side={side}
        initial={reduced ? { opacity: 0 } : offscreen[side]}
        animate={reduced ? { opacity: 1 } : { [axis]: 0, opacity: 1 }}
        exit={reduced ? { opacity: 0 } : offscreen[side]}
        style={{
          position: "fixed",
          ...positionStyle[side],
          ...style,
        }}
        transition={reduced ? reducedTransition : (transition ?? spring.soft)}
      >
        {children}
      </m.div>
    </SheetPrimitive.Content>
  );
}

export type SheetHeaderProps = React.ComponentProps<"div">;

export function SheetHeader(props: SheetHeaderProps) {
  return <div data-slot="sheet-header" {...props} />;
}

export type SheetFooterProps = React.ComponentProps<"div">;

export function SheetFooter(props: SheetFooterProps) {
  return <div data-slot="sheet-footer" {...props} />;
}

export type SheetTitleProps = React.ComponentProps<typeof SheetPrimitive.Title>;

export function SheetTitle(props: SheetTitleProps) {
  return <SheetPrimitive.Title data-slot="sheet-title" {...props} />;
}

export type SheetDescriptionProps = React.ComponentProps<typeof SheetPrimitive.Description>;

export function SheetDescription(props: SheetDescriptionProps) {
  return <SheetPrimitive.Description data-slot="sheet-description" {...props} />;
}

export { useSheet, type SheetContextType };
