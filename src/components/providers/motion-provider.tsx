"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { useContext } from "react";
import { UiContext } from "./ui-provider";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

/**
 * Root Motion provider. Loads `domAnimation` lazily (keeping `domMax` out of
 * the initial bundle) and enforces `MotionConfig` `reducedMotion`.
 * Components use `m.*` from "motion/react-m".
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const ui = useContext(UiContext);

  return (
    <MotionConfig reducedMotion={ui?.reduceMotion ? "always" : "user"}>
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
