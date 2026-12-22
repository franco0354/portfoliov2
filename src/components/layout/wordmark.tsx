"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { loadGsap, waitForScrollIntent } from "@/lib/gsap";

/**
 * Giant footer wordmark. Letters rise out of individual masks, scrubbed to the
 * last stretch of scroll. Without JS or with reduced motion it's simply there.
 * Decorative (aria-hidden): the name already appears in the header and footer.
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
            { yPercent: 150 },
            {
              yPercent: 0,
              ease: "none",
              stagger: 0.035,
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 0.8,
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
