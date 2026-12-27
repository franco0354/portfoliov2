"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MotionMaxScope } from "@/components/providers/motion-max-scope";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { PresenceGate, syncScrollLock, useFocusTrap, useScrollLock } from "./_utils";

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MorphingModalProps {
  /** Active view id. `null` closes the modal. */
  viewId: string | null;
  /** Called on Escape or backdrop press. */
  onClose: () => void;
  children: ReactNode;
  placement?: "center" | "bottom";
  /** Optional origin rect for center-morph scale trajectory (zero cross-chunk layoutId). */
  originRect?: OriginRect | null;
  ariaLabel?: string;
  className?: string;
  backdropClassName?: string;
}

/**
 * Signal-adapted MorphingModal:
 * - Wraps itself in synchronous `<MotionMaxScope>` so `next/dynamic` keeps `domMax`
 *   out of the critical bundle while ready on frame 1.
 * - Uses `PresenceGate` + `inert` so exiting modals never swallow clicks.
 * - Zero `filter: blur(...)`, zero bounce (`spring.soft`, `reducedTransition`).
 */
export function MorphingModal({
  viewId,
  onClose,
  children,
  placement = "center",
  originRect,
  ariaLabel,
  className,
  backdropClassName,
}: MorphingModalProps) {
  const open = viewId !== null;
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const [headingId, setHeadingId] = useState<string>();
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  useFocusTrap(open && Boolean(portalTarget), panelRef, { onEscape: onClose });
  useScrollLock(open);

  useLayoutEffect(() => {
    if (!viewId || ariaLabel || !panelRef.current) return;
    const heading = panelRef.current.querySelector<HTMLElement>("h1, h2, h3, h4, h5, h6");
    if (heading && !heading.id) heading.id = `${uid}-${viewId}-title`;
    setHeadingId(heading?.id);
  }, [viewId, ariaLabel, uid]);

  const enterY = reduced ? 0 : placement === "bottom" ? 28 : 14;
  const enterScale = reduced ? 1 : originRect ? 0.94 : 0.97;
  const originOffset = (() => {
    if (reduced || !originRect || typeof window === "undefined") return { x: 0, y: 0 };
    const cx = originRect.left + originRect.width / 2 - window.innerWidth / 2;
    const cy = originRect.top + originRect.height / 2 - window.innerHeight / 2;
    return {
      x: Math.max(-120, Math.min(120, cx * 0.18)),
      y: Math.max(-90, Math.min(90, cy * 0.18)),
    };
  })();

  const content = (
    <MotionMaxScope>
      <AnimatePresence initial={false} onExitComplete={syncScrollLock}>
        {open && (
          <PresenceGate key="morph-backdrop">
            {({ gate }) => (
              <m.button
                type="button"
                aria-label="Close modal"
                tabIndex={-1}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reducedTransition}
                {...gate}
                onClick={onClose}
                className={cn(
                  "pointer-events-auto fixed inset-0 z-[100] bg-bg/85",
                  backdropClassName,
                )}
              />
            )}
          </PresenceGate>
        )}

        {open && (
          <PresenceGate key="morph-panel-layer">
            {({ isPresent, gate }) => (
              <div
                inert={!isPresent}
                className={cn(
                  "pointer-events-none fixed inset-4 z-[100] flex justify-center sm:inset-6",
                  placement === "bottom" ? "items-end pb-2" : "items-center",
                )}
              >
                <m.div
                  ref={panelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label={ariaLabel}
                  aria-labelledby={ariaLabel ? undefined : headingId}
                  tabIndex={-1}
                  layout={!reduced}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: originOffset.x,
                          y: originRect ? originOffset.y : enterY,
                          scale: enterScale,
                        }
                  }
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={
                    reduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: originOffset.x,
                          y: originRect ? originOffset.y : enterY,
                          scale: enterScale,
                        }
                  }
                  transition={reduced ? reducedTransition : spring.soft}
                  {...gate}
                  className={cn(
                    "pointer-events-auto relative w-full max-w-4xl overflow-hidden rounded-sm border border-line-strong bg-surface text-fg will-change-transform outline-none",
                    className,
                  )}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <m.div
                      key={viewId}
                      data-view={viewId}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={reduced ? reducedTransition : spring.snappy}
                    >
                      <PresenceGate>
                        {({ isPresent: viewPresent }) => <div inert={!viewPresent}>{children}</div>}
                      </PresenceGate>
                    </m.div>
                  </AnimatePresence>
                </m.div>
              </div>
            )}
          </PresenceGate>
        )}
      </AnimatePresence>
    </MotionMaxScope>
  );

  if (!portalTarget) return null;
  return createPortal(content, portalTarget);
}
