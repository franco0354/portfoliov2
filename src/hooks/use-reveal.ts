"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { loadGsap, waitForScrollIntent } from "@/lib/gsap";
import { dur, gsapEase, stagger } from "@/lib/motion";

/**
 * Scroll reveals scoped to a container. Progressive enhancement: nothing starts
 * hidden in CSS, so content stays readable without JS.
 *
 * Supported markers inside the scope:
 * - [data-split]: line-masked text reveal via GSAP SplitText (after fonts ready)
 * - [data-clip-reveal]: inset(100% 0 0 0) -> inset(0%) image/block mask reveal
 * - [data-reveal]: subtle fade + y reveal (staggers children if [data-reveal-group])
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const scope = ref.current;
    if (!scope) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    const init = async () => {
      await waitForScrollIntent();
      if (cancelled) return;
      const [{ gsap, SplitText }] = await Promise.all([loadGsap(), document.fonts.ready]);
      if (cancelled) return;

      const splits: { revert: () => void }[] = [];

      const ctx = gsap.context(() => {
        // 1. Split-line headings
        scope.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          if (reduced) {
            gsap.from(el, {
              opacity: 0,
              duration: 0.45,
              ease: "power1.out",
              clearProps: "opacity",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            });
            return;
          }

          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            aria: "auto",
            autoSplit: true,
            onSplit(self) {
              // Preserve tight display leading (0.95) without clipping descenders (g, y, p).
              self.masks.forEach((mask) => {
                const node = mask as HTMLElement;
                node.style.paddingBottom = "0.18em";
                node.style.marginBottom = "-0.18em";
              });
              return gsap.from(self.lines, {
                yPercent: 120,
                duration: dur.reveal,
                stagger: 0.07,
                ease: gsapEase.out,
                clearProps: "transform",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              });
            },
          });
          splits.push(split);
        });

        // 2. Clip-path image/frame reveals
        scope.querySelectorAll<HTMLElement>("[data-clip-reveal]").forEach((el) => {
          if (reduced) {
            gsap.from(el, {
              opacity: 0,
              duration: 0.45,
              ease: "power1.out",
              clearProps: "opacity",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            });
            return;
          }

          gsap.fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: gsapEase.out,
              clearProps: "clipPath",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        // 3. Staggered groups
        scope.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>(":scope > [data-reveal-item]");
          if (!items.length) return;
          gsap.from(items, {
            opacity: 0,
            y: reduced ? 0 : 18,
            duration: reduced ? 0.4 : dur.reveal,
            stagger: reduced ? 0 : stagger,
            ease: reduced ? "power1.out" : gsapEase.out,
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          });
        });

        // 4. Standalone reveal blocks
        scope.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: reduced ? 0 : 16,
            duration: reduced ? 0.4 : dur.reveal,
            ease: reduced ? "power1.out" : gsapEase.out,
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
      }, scope);

      revert = () => {
        splits.forEach((s) => s.revert());
        ctx.revert();
      };
    };

    void init();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [reduced]);

  return ref;
}
