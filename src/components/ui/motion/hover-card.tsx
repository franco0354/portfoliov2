"use client";

import { AnimatePresence, type HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { HoverCard as HoverCardPrimitive } from "radix-ui";
import * as React from "react";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";

type HoverCardContextType = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const [HoverCardProvider, useHoverCard] =
  getStrictContext<HoverCardContextType>("HoverCardContext");

export type HoverCardProps = React.ComponentProps<typeof HoverCardPrimitive.Root>;

export function HoverCard(props: HoverCardProps) {
  const [isOpen, setIsOpen] = useControlledState({
    value: props?.open,
    defaultValue: props?.defaultOpen,
    onChange: props?.onOpenChange,
  });

  return (
    <HoverCardProvider value={{ isOpen: Boolean(isOpen), setIsOpen }}>
      <HoverCardPrimitive.Root data-slot="hover-card" {...props} onOpenChange={setIsOpen} />
    </HoverCardProvider>
  );
}

export type HoverCardTriggerProps = React.ComponentProps<typeof HoverCardPrimitive.Trigger>;

export function HoverCardTrigger(props: HoverCardTriggerProps) {
  return <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />;
}

export type HoverCardPortalProps = Omit<
  React.ComponentProps<typeof HoverCardPrimitive.Portal>,
  "forceMount"
>;

export function HoverCardPortal(props: HoverCardPortalProps) {
  const { isOpen } = useHoverCard();

  return (
    <AnimatePresence>
      {isOpen && <HoverCardPrimitive.Portal forceMount data-slot="hover-card-portal" {...props} />}
    </AnimatePresence>
  );
}

export type HoverCardContentProps = Omit<
  React.ComponentProps<typeof HoverCardPrimitive.Content>,
  "forceMount" | "asChild"
> &
  HTMLMotionProps<"div">;

export function HoverCardContent({
  align,
  alignOffset,
  side,
  sideOffset,
  avoidCollisions,
  collisionBoundary,
  collisionPadding,
  arrowPadding,
  sticky,
  hideWhenDetached,
  transition,
  ...props
}: HoverCardContentProps) {
  const reduced = useReducedMotion();

  return (
    <HoverCardPrimitive.Content
      asChild
      forceMount
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      avoidCollisions={avoidCollisions}
      collisionBoundary={collisionBoundary}
      collisionPadding={collisionPadding}
      arrowPadding={arrowPadding}
      sticky={sticky}
      hideWhenDetached={hideWhenDetached}
    >
      <m.div
        key="hover-card-content"
        data-slot="hover-card-content"
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 4 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 4 }}
        transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
        {...props}
      />
    </HoverCardPrimitive.Content>
  );
}

export type HoverCardArrowProps = React.ComponentProps<typeof HoverCardPrimitive.Arrow>;

export function HoverCardArrow(props: HoverCardArrowProps) {
  return <HoverCardPrimitive.Arrow data-slot="hover-card-arrow" {...props} />;
}

export { useHoverCard, type HoverCardContextType };
