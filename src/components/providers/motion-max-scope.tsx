"use client";

import { domMax, LazyMotion } from "motion/react";

/**
 * Synchronous `domMax` LazyMotion boundary used exclusively inside `next/dynamic`
 * lazy chunks (`Files`, `MultiSelect`, `Drawer`, `BottomSheet`, `AnimatedToastStack`,
 * `MorphingModal`, `CaseTabs`). Keeps `domMax` completely out of the initial
 * homepage bundle while ensuring `loadedRenderer` is ready on frame 1.
 */
export function MotionMaxScope({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      {children}
    </LazyMotion>
  );
}
