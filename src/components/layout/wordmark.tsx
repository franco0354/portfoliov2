"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { loadGsap, waitForScrollIntent } from "@/lib/gsap";
import { gsapEase } from "@/lib/motion";

/**
 * Giant footer wordmark. Shown at full height once scrolled into view via a
 * one-shot reveal (never left partially cropped at page bottom). Without JS or
 * with reduced motion it renders settled immediately. Decorative (aria-hidden).
 */
export function Wordmark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root || reduced) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    void waitForScrollIntent()
      .then(() => (cancelled ? null : loadGsap()))
      .then((bundle) => {
        if (cancelled || !bundle) return;
        const { gsap } = bundle;
        const ctx = gsap.context(() => {
          gsap.fromTo(
            "[data-letter]",
            { yPercent: 32, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.65,
              ease: gsapEase.out,
              stagger: 0.02,
              scrollTrigger: {
                trigger: root,
                start: "top 98%",
                once: true,
              },
            },
          );
        }, root);
        revert = () => ctx.revert();
      });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [reduced]);

  return (
    <div ref={ref} aria-hidden className="wordmark-wrap container-x select-none">
      <p className="wordmark flex font-display font-semibold whitespace-nowrap text-fg">
        {Array.from(text).map((char, i) => (
          <span key={i} className="wordmark-mask">
            <span data-letter className="inline-block will-change-transform">
              {char === " " ? "\u00A0" : char}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
}
