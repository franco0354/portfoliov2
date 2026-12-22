"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { loadGsap, waitForScrollIntent } from "@/lib/gsap";

type Options = {
  /** Travel in percent of element height (-amount to +amount). 7% ≈ 0.88x scroll speed. */
  amount?: number;
};

/**
 * Scrubbed vertical parallax for an image inside a masked overflow-hidden frame.
 * Pair with `scale-[1.15]` on the target so edges never expose the frame background.
 */
export function useParallax<T extends HTMLElement>({ amount = 7 }: Options = {}) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const trigger = triggerRef.current;
    const target = targetRef.current;
    if (!trigger || !target || reduced) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void waitForScrollIntent()
      .then(() => (cancelled ? null : loadGsap()))
      .then((bundle) => {
        if (cancelled || !bundle) return;
        const { gsap } = bundle;
        const ctx = gsap.context(() => {
          gsap.fromTo(
            target,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }, trigger);
        revert = () => ctx.revert();
      });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [amount, reduced]);

  return { triggerRef, targetRef };
}
