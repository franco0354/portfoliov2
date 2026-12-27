"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Contrast,
  Copy,
  Download,
  ExternalLink,
  Menu,
  X,
} from "@/components/ui/icons";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface AnimateIconProps {
  children: React.ReactNode;
  animateOnHover?: boolean;
  hoverTransform?: { x?: number; y?: number; rotate?: number; scale?: number };
  className?: string;
}

/**
 * Lightweight Signal icon animation wrapper using `m.span` ("motion/react-m").
 * Hover animations are strictly gated behind fine pointer + !reducedMotion.
 */
export function AnimateIcon({
  children,
  animateOnHover = true,
  hoverTransform = { scale: 1.06 },
  className,
}: AnimateIconProps) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const canHover = animateOnHover && fine && !reduced;

  return (
    <m.span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      whileHover={canHover ? hoverTransform : undefined}
      transition={reduced ? reducedTransition : spring.snappy}
    >
      {children}
    </m.span>
  );
}

export function AnimatedCopyCheckIcon({
  copied,
  className,
}: {
  copied: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const transition = reduced ? reducedTransition : spring.snappy;

  return (
    <span
      aria-hidden
      className={cn("relative inline-grid size-4 shrink-0 place-items-center", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <m.span
            key="check"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
            transition={transition}
            className="inline-flex items-center justify-center text-accent-ink"
          >
            <Check className="size-4" />
          </m.span>
        ) : (
          <m.span
            key="copy"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
            transition={transition}
            className="inline-flex items-center justify-center"
          >
            <Copy className="size-4" />
          </m.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export function AnimatedMenuCloseIcon({ open, className }: { open: boolean; className?: string }) {
  const reduced = useReducedMotion();
  const transition = reduced ? reducedTransition : spring.snappy;

  return (
    <span
      aria-hidden
      className={cn("relative inline-grid size-4 shrink-0 place-items-center", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <m.span
            key="close"
            initial={reduced ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.85 }}
            transition={transition}
            className="inline-flex items-center justify-center"
          >
            <X className="size-4" />
          </m.span>
        ) : (
          <m.span
            key="menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.85 }}
            transition={transition}
            className="inline-flex items-center justify-center"
          >
            <Menu className="size-4" />
          </m.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export function AnimatedArrowIcon({
  direction = "right",
  className,
}: {
  direction?: "right" | "left" | "up" | "up-right";
  className?: string;
}) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const canHover = fine && !reduced;

  const hoverDelta =
    direction === "right"
      ? { x: 2 }
      : direction === "left"
        ? { x: -2 }
        : direction === "up"
          ? { y: -2 }
          : { x: 2, y: -2 };

  const Icon =
    direction === "right"
      ? ArrowRight
      : direction === "left"
        ? ArrowLeft
        : direction === "up"
          ? ArrowUp
          : ArrowUpRight;

  return (
    <m.span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      whileHover={canHover ? hoverDelta : undefined}
      transition={reduced ? reducedTransition : spring.snappy}
    >
      <Icon className="size-4" />
    </m.span>
  );
}

export function AnimatedDownloadIcon({ className }: { className?: string }) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();

  return (
    <m.span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      whileHover={fine && !reduced ? { y: 1.5 } : undefined}
      transition={reduced ? reducedTransition : spring.snappy}
    >
      <Download className="size-4" />
    </m.span>
  );
}

export function AnimatedContrastIcon({ className }: { className?: string }) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();

  return (
    <m.span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      whileHover={fine && !reduced ? { rotate: 180 } : undefined}
      transition={reduced ? reducedTransition : spring.snappy}
    >
      <Contrast className="size-4 transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] light:-scale-x-100" />
    </m.span>
  );
}

export function AnimatedExternalLinkIcon({ className }: { className?: string }) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();

  return (
    <m.span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      whileHover={fine && !reduced ? { x: 1.5, y: -1.5 } : undefined}
      transition={reduced ? reducedTransition : spring.snappy}
    >
      <ExternalLink className="size-4" />
    </m.span>
  );
}
