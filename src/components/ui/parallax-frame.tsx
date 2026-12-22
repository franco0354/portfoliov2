"use client";

import { useParallax } from "@/hooks/use-parallax";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  amount?: number;
  style?: React.CSSProperties;
};

/**
 * Masked frame whose inner media scrolls at ~0.88x speed via GSAP ScrollTrigger.
 * Disabled under prefers-reduced-motion; works as a normal static frame without JS.
 */
export function ParallaxFrame({ children, className, innerClassName, amount = 4, style }: Props) {
  const { triggerRef, targetRef } = useParallax<HTMLDivElement>({ amount });

  return (
    <div ref={triggerRef} style={style} className={cn("relative overflow-hidden", className)}>
      <div
        ref={targetRef}
        className={cn(
          "relative size-full motion-safe:scale-[1.09] motion-safe:will-change-transform",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
