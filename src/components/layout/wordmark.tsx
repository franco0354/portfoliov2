"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { loadGsap, waitForScrollIntent } from "@/lib/gsap";
import { dur, gsapEase } from "@/lib/motion";

/**
 * Giant footer wordmark. Enters with a single clip-path line reveal on scroll
 * into view (no permanent per-letter GPU layers; cleared on complete). Without
 * JS or with reduced motion it stays legible immediately. Decorative (aria-hidden).
 */
export function Wordmark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    const line = lineRef.current;
    if (!root || !line) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void waitForScrollIntent()
      .then(() => (cancelled ? null : loadGsap()))
      .then((bundle) => {
        if (cancelled || !bundle) return;
        const { gsap } = bundle;
        const ctx = gsap.context(() => {
          if (reduced) {
            gsap.from(line, {
              opacity: 0,
              duration: dur.reduced,
              ease: "power1.out",
              clearProps: "opacity",
              scrollTrigger: {
                trigger: root,
                start: "top 98%",
                once: true,
              },
            });
            return;
          }

          gsap.fromTo(
            line,
            { clipPath: "inset(100% 0% 0% 0%)", yPercent: 14 },
            {
              clipPath: "inset(-15% 0% -22% 0%)",
              yPercent: 0,
              duration: dur.clip,
              ease: gsapEase.out,
              willChange: "clip-path, transform",
              clearProps: "clipPath,transform,willChange",
              scrollTrigger: {
                trigger: root,
                start: "top 96%",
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
      <p ref={lineRef} className="wordmark font-display font-semibold whitespace-nowrap text-fg">
        {text}
      </p>
    </div>
  );
}
