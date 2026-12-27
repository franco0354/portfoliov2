"use client";

import { AnimatePresence, type PanInfo } from "motion/react";
import * as m from "motion/react-m";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MotionMaxScope } from "@/components/providers/motion-max-scope";
import { X } from "@/components/ui/icons";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type ToastStatus = "neutral" | "success" | "info" | "warning" | "error";

export interface AnimatedToast {
  id: string;
  message: string;
  description?: string;
  status?: ToastStatus;
  duration?: number;
}

export interface AnimatedToastStackProps {
  toasts: AnimatedToast[];
  onDismiss: (id: string) => void;
  maxVisible?: number;
  className?: string;
}

const SWIPE_DISTANCE = 48;
const SWIPE_SPEED = 450;

function ToastCard({
  toast,
  indexFromTop,
  total,
  expanded,
  onDismiss,
}: {
  toast: AnimatedToast;
  indexFromTop: number;
  total: number;
  expanded: boolean;
  onDismiss: (id: string) => void;
}) {
  const reduced = useReducedMotion();
  const isFront = indexFromTop === 0;
  const tuckY = expanded ? -indexFromTop * 56 : -indexFromTop * 6;
  const tuckScale = expanded || reduced ? 1 : Math.max(0.9, 1 - indexFromTop * 0.04);
  const transition = reduced ? reducedTransition : spring.snappy;

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (
      Math.abs(info.offset.x) > SWIPE_DISTANCE ||
      Math.abs(info.velocity.x) > SWIPE_SPEED ||
      info.offset.y > SWIPE_DISTANCE ||
      info.velocity.y > SWIPE_SPEED
    ) {
      onDismiss(toast.id);
    }
  };

  return (
    <m.div
      layout={!reduced}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
      animate={{
        opacity: total > 1 && !expanded && indexFromTop >= 2 ? 0.72 : 1,
        y: tuckY,
        scale: tuckScale,
      }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
      transition={transition}
      drag={isFront && !reduced ? true : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={{ left: 0.5, right: 0.5, top: 0.05, bottom: 0.5 }}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      style={{ zIndex: 10 - indexFromTop }}
      className={cn(
        "pointer-events-auto col-start-1 row-start-1 flex min-h-11 w-full items-center justify-between gap-3 rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 text-fg",
        !isFront && !expanded && "pointer-events-none",
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            toast.status === "error"
              ? "bg-accent"
              : toast.status === "success"
                ? "bg-live"
                : "bg-accent",
          )}
        />
        <div className="min-w-0">
          <p className="truncate label-mono text-fg">{toast.message}</p>
          {toast.description && (
            <p className="mt-0.5 truncate text-xs text-muted">{toast.description}</p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="relative inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-muted transition-colors duration-[var(--dur-micro)] outline-none after:absolute after:-inset-2.5 focus-visible:text-fg focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:text-fg"
      >
        <X className="size-3.5" />
      </button>
    </m.div>
  );
}

export function AnimatedToastStack({
  toasts,
  onDismiss,
  maxVisible = 3,
  className,
}: AnimatedToastStackProps) {
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);
  const [paused, setPaused] = useState(false);
  const timersRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  const clearTimer = useCallback((id: string) => {
    const existing = timersRef.current.get(id);
    if (existing !== undefined) {
      window.clearTimeout(existing);
      timersRef.current.delete(id);
    }
  }, []);

  useEffect(() => {
    if (paused) {
      for (const timer of timersRef.current.values()) {
        window.clearTimeout(timer);
      }
      timersRef.current.clear();
      return;
    }

    for (const toast of toasts) {
      if (timersRef.current.has(toast.id)) continue;
      const ms = toast.duration ?? 2600;
      if (ms <= 0) continue;
      const id = window.setTimeout(() => {
        timersRef.current.delete(toast.id);
        onDismiss(toast.id);
      }, ms);
      timersRef.current.set(toast.id, id);
    }

    for (const [id] of timersRef.current) {
      if (!toasts.some((t) => t.id === id)) {
        clearTimer(id);
      }
    }
  }, [toasts, paused, onDismiss, clearTimer]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const visible = toasts.slice(-maxVisible);

  const stack = (
    <MotionMaxScope>
      <div
        role="status"
        aria-live="polite"
        aria-label="Notifications"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className={cn(
          "pointer-events-none fixed bottom-6 left-1/2 z-[120] grid w-[min(22.5rem,calc(100vw-2rem))] -translate-x-1/2 items-end",
          className,
        )}
      >
        <AnimatePresence initial={false}>
          {visible.map((toast, idx) => (
            <ToastCard
              key={toast.id}
              toast={toast}
              indexFromTop={visible.length - 1 - idx}
              total={visible.length}
              expanded={paused && visible.length > 1}
              onDismiss={onDismiss}
            />
          ))}
        </AnimatePresence>
      </div>
    </MotionMaxScope>
  );

  if (!portalTarget) return null;
  return createPortal(stack, portalTarget);
}

export default AnimatedToastStack;
