"use client";

import { AnimatePresence, type PanInfo, useDragControls } from "motion/react";
import * as m from "motion/react-m";
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MotionMaxScope } from "@/components/providers/motion-max-scope";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { PresenceGate, syncScrollLock, useFocusTrap, useScrollLock } from "./_utils";

const FLING = 450;
const DISMISS_SHARE = 0.3;
const NO_DRAG =
  "input, textarea, select, [contenteditable='true'], [role='slider'], [data-drawer-no-drag]";

export interface MotionDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: "left" | "right" | "bottom";
  children: ReactNode;
  className?: string;
  backdropClassName?: string;
  ariaLabel?: string;
  dismissable?: boolean;
}

/**
 * Signal-adapted swipe-to-dismiss Drawer / BottomSheet primitive.
 * Wraps itself in synchronous `<MotionMaxScope>` so `drag` works inside
 * `next/dynamic` chunks without putting `domMax` into the initial bundle.
 */
export function MotionDrawer({
  open,
  onOpenChange,
  side = "right",
  children,
  className,
  backdropClassName,
  ariaLabel,
  dismissable = true,
}: MotionDrawerProps) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  useFocusTrap(open && Boolean(portalTarget), panelRef, {
    onEscape: dismissable ? () => onOpenChange(false) : undefined,
  });
  useScrollLock(open);

  const isBottom = side === "bottom";
  const offscreen =
    side === "right" ? { x: "100%" } : side === "left" ? { x: "-100%" } : { y: "100%" };
  const resting = isBottom ? { y: 0 } : { x: 0 };
  const toward = side === "left" ? -1 : 1;

  const startSwipe = (event: PointerEvent<HTMLDivElement>) => {
    if (!dismissable || reduced || event.pointerType === "mouse") return;
    if ((event.target as Element).closest(NO_DRAG)) return;
    dragControls.start(event);
  };

  const endSwipe = (_: unknown, info: PanInfo) => {
    if (isBottom) {
      const h = panelRef.current?.offsetHeight ?? 320;
      if (info.velocity.y > FLING || info.offset.y > h * DISMISS_SHARE) {
        onOpenChange(false);
      }
      return;
    }
    const distance = info.offset.x * toward;
    const speed = info.velocity.x * toward;
    const w = panelRef.current?.offsetWidth ?? 320;
    if (speed > FLING || distance > w * DISMISS_SHARE) {
      onOpenChange(false);
    }
  };

  const tree = (
    <MotionMaxScope>
      <AnimatePresence initial={false} onExitComplete={syncScrollLock}>
        {open && (
          <PresenceGate key="drawer-backdrop">
            {({ gate }) => (
              <m.button
                type="button"
                aria-label="Close"
                tabIndex={-1}
                onClick={() => dismissable && onOpenChange(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reducedTransition}
                {...gate}
                className={cn(
                  "fixed inset-0 z-[90] h-full w-full cursor-default bg-bg/80",
                  backdropClassName,
                )}
              />
            )}
          </PresenceGate>
        )}

        {open && (
          <PresenceGate key="drawer-panel">
            {({ isPresent, gate }) => (
              <m.div
                ref={panelRef}
                tabIndex={-1}
                role="dialog"
                aria-modal="true"
                aria-label={ariaLabel}
                inert={!isPresent}
                initial={reduced ? { opacity: 0 } : offscreen}
                animate={reduced ? { opacity: 1 } : resting}
                exit={reduced ? { opacity: 0 } : offscreen}
                transition={reduced ? reducedTransition : spring.soft}
                drag={reduced || !dismissable ? false : isBottom ? "y" : "x"}
                dragControls={dragControls}
                dragListener={false}
                dragConstraints={isBottom ? { top: 0, bottom: 0 } : { left: 0, right: 0 }}
                dragElastic={
                  isBottom
                    ? { top: 0.04, bottom: 1 }
                    : side === "right"
                      ? { left: 0.04, right: 1 }
                      : { left: 1, right: 0.04 }
                }
                dragMomentum={false}
                onPointerDown={startSwipe}
                onDragEnd={endSwipe}
                {...gate}
                className={cn(
                  "fixed z-[95] flex flex-col border-line-strong bg-surface text-fg outline-none",
                  isBottom
                    ? "inset-x-0 bottom-0 max-h-[85dvh] touch-pan-x border-t"
                    : side === "right"
                      ? "inset-y-0 right-0 w-80 max-w-[88vw] touch-pan-y border-l"
                      : "inset-y-0 left-0 w-80 max-w-[88vw] touch-pan-y border-r",
                  className,
                )}
              >
                {children}
              </m.div>
            )}
          </PresenceGate>
        )}
      </AnimatePresence>
    </MotionMaxScope>
  );

  if (!portalTarget) return null;
  return createPortal(tree, portalTarget);
}
