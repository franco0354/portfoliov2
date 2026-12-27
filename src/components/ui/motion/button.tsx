"use client";

import type { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import * as React from "react";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { dur, durMs, ease, reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Slot, type WithAsChild } from "./slot";

/* ── Base Motion Button ─────────────────────────────────────────────────── */

export type MotionButtonProps = WithAsChild<
  HTMLMotionProps<"button"> & {
    hoverScale?: number;
    tapScale?: number;
  }
>;

export function MotionButton({
  hoverScale = 1.01,
  tapScale = 0.985,
  asChild = false,
  transition,
  ...props
}: MotionButtonProps) {
  const reduced = useReducedMotion();
  const fine = useMediaQuery(FINE_POINTER);
  const Component = (asChild ? Slot : m.button) as React.ElementType;

  return (
    <Component
      whileTap={reduced ? undefined : { scale: tapScale }}
      whileHover={reduced || !fine ? undefined : { scale: hoverScale }}
      transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
      {...props}
    />
  );
}

/* ── FlipButton ─────────────────────────────────────────────────────────── */

export type FlipDirection = "top" | "bottom" | "left" | "right";

type FlipButtonContextType = {
  from: FlipDirection;
  isVertical: boolean;
  rotateAxis: "rotateX" | "rotateY";
};

const [FlipButtonProvider, useFlipButton] =
  getStrictContext<FlipButtonContextType>("FlipButtonContext");

export type FlipButtonProps = WithAsChild<
  HTMLMotionProps<"button"> & {
    from?: FlipDirection;
    tapScale?: number;
  }
>;

export function FlipButton({
  from = "top",
  tapScale = 0.985,
  asChild = false,
  style,
  ...props
}: FlipButtonProps) {
  const reduced = useReducedMotion();
  const fine = useMediaQuery(FINE_POINTER);
  const isVertical = from === "top" || from === "bottom";
  const rotateAxis = isVertical ? "rotateX" : "rotateY";
  const Component = (asChild ? Slot : m.button) as React.ElementType;

  return (
    <FlipButtonProvider value={{ from, isVertical, rotateAxis }}>
      <Component
        data-slot="flip-button"
        initial="initial"
        whileHover={!reduced && fine ? "hover" : undefined}
        whileTap={reduced ? undefined : { scale: tapScale }}
        style={{
          display: "inline-grid",
          placeItems: "center",
          perspective: reduced ? undefined : "1000px",
          ...style,
        }}
        {...props}
      />
    </FlipButtonProvider>
  );
}

export type FlipButtonFaceProps = WithAsChild<HTMLMotionProps<"span">>;

export function FlipButtonFront({
  transition,
  asChild = false,
  style,
  ...props
}: FlipButtonFaceProps) {
  const reduced = useReducedMotion();
  const { from, isVertical, rotateAxis } = useFlipButton();
  const frontOffset = from === "top" || from === "left" ? "50%" : "-50%";

  const frontVariants = reduced
    ? {
        initial: { opacity: 1 },
        hover: { opacity: 1 },
      }
    : {
        initial: {
          opacity: 1,
          [rotateAxis]: 0,
          ...(isVertical ? { y: "0%" } : { x: "0%" }),
        },
        hover: {
          opacity: 0,
          [rotateAxis]: 90,
          ...(isVertical ? { y: frontOffset } : { x: frontOffset }),
        },
      };

  const Component = (asChild ? Slot : m.span) as React.ElementType;

  return (
    <Component
      data-slot="flip-button-front"
      variants={frontVariants}
      transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
      style={{
        gridArea: "1 / 1",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
      {...props}
    />
  );
}

export function FlipButtonBack({
  transition,
  asChild = false,
  style,
  ...props
}: FlipButtonFaceProps) {
  const reduced = useReducedMotion();
  const { from, isVertical, rotateAxis } = useFlipButton();
  const backOffset = from === "top" || from === "left" ? "-50%" : "50%";

  const backVariants = reduced
    ? {
        initial: { opacity: 0 },
        hover: { opacity: 0 },
      }
    : {
        initial: {
          opacity: 0,
          [rotateAxis]: 90,
          ...(isVertical ? { y: backOffset } : { x: backOffset }),
        },
        hover: {
          opacity: 1,
          [rotateAxis]: 0,
          ...(isVertical ? { y: "0%" } : { x: "0%" }),
        },
      };

  const Component = (asChild ? Slot : m.span) as React.ElementType;

  return (
    <Component
      data-slot="flip-button-back"
      variants={backVariants}
      transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
      style={{
        gridArea: "1 / 1",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
      {...props}
    />
  );
}

/* ── RippleButton ───────────────────────────────────────────────────────── */

type Ripple = { id: number; x: number; y: number };

const [RippleButtonProvider, useRippleButton] = getStrictContext<{
  ripples: Ripple[];
}>("RippleButtonContext");

export type RippleButtonProps = WithAsChild<
  HTMLMotionProps<"button"> & {
    hoverScale?: number;
    tapScale?: number;
  }
>;

export function RippleButton({
  ref,
  onClick,
  hoverScale = 1.01,
  tapScale = 0.985,
  asChild = false,
  style,
  ...props
}: RippleButtonProps & { ref?: React.Ref<HTMLButtonElement> }) {
  const reduced = useReducedMotion();
  const fine = useMediaQuery(FINE_POINTER);
  const [ripples, setRipples] = React.useState<Ripple[]>([]);
  const localRef = React.useRef<HTMLButtonElement>(null);
  React.useImperativeHandle(ref, () => localRef.current as HTMLButtonElement);

  const createRipple = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (reduced) return;
      const el = localRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev, { id, x, y }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, durMs.ripple);
    },
    [reduced],
  );

  const handleClick = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      createRipple(event);
      onClick?.(event);
    },
    [createRipple, onClick],
  );

  const Component = (asChild ? Slot : m.button) as React.ElementType;

  return (
    <RippleButtonProvider value={{ ripples }}>
      <Component
        ref={localRef}
        data-slot="ripple-button"
        onClick={handleClick}
        whileTap={reduced ? undefined : { scale: tapScale }}
        whileHover={reduced || !fine ? undefined : { scale: hoverScale }}
        transition={reduced ? reducedTransition : spring.snappy}
        style={{
          position: "relative",
          overflow: "hidden",
          ...style,
        }}
        {...props}
      />
    </RippleButtonProvider>
  );
}

export type RippleButtonRipplesProps = HTMLMotionProps<"span"> & {
  color?: string;
  scale?: number;
};

export function RippleButtonRipples({
  color = "color-mix(in srgb, currentColor 18%, transparent)",
  scale = 12,
  className,
  style,
  ...props
}: RippleButtonRipplesProps) {
  const reduced = useReducedMotion();
  const { ripples } = useRippleButton();

  if (reduced) return null;

  return (
    <>
      {ripples.map((ripple) => (
        <m.span
          key={ripple.id}
          aria-hidden
          initial={{ scale: 0, opacity: 0.45 }}
          animate={{ scale, opacity: 0 }}
          transition={{ duration: dur.ripple, ease: ease.out }}
          className={cn("pointer-events-none absolute size-5 rounded-full", className)}
          style={{
            backgroundColor: color,
            top: ripple.y - 10,
            left: ripple.x - 10,
            ...style,
          }}
          {...props}
        />
      ))}
    </>
  );
}

/* ── LiquidButton ───────────────────────────────────────────────────────── */

export type LiquidButtonProps = WithAsChild<
  HTMLMotionProps<"button"> & {
    hoverScale?: number;
    tapScale?: number;
  }
>;

/**
 * Signal-adapted LiquidButton: uses GPU `scaleY` fill sweep (`transform` only,
 * zero linear-gradient hacks or bounce) behind text for tactile editorial CTA feel.
 */
export function LiquidButton({
  hoverScale = 1.01,
  tapScale = 0.985,
  asChild = false,
  className,
  children,
  ...props
}: LiquidButtonProps) {
  const reduced = useReducedMotion();
  const fine = useMediaQuery(FINE_POINTER);
  const Component = (asChild ? Slot : m.button) as React.ElementType;

  return (
    <Component
      data-slot="liquid-button"
      whileTap={reduced ? undefined : { scale: tapScale }}
      whileHover={reduced || !fine ? undefined : { scale: hoverScale }}
      transition={reduced ? reducedTransition : spring.snappy}
      className={cn("group/liquid relative overflow-hidden", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
