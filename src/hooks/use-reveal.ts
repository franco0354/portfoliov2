"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { loadGsap, waitForScrollIntent } from "@/lib/gsap";
import { dur, durMs, gsapEase, stagger } from "@/lib/motion";
import { msSinceRouteTransition } from "@/lib/view-transition";

type RevealOptions = {
  /**
   * For SPA destination pages (e.g. case studies): animate above-the-fold
   * `[data-stagger-in]` blocks after the shared-element View Transition lands,
   * without bypassing `waitForScrollIntent()` on cold first loads.
   */
  afterRouteTransition?: boolean;
};

/**
 * Scroll reveals scoped to a container. Progressive enhancement: nothing starts
 * hidden in CSS, so content stays readable without JS.
 *
 * Supported markers inside the scope:
 * - [data-section-header]: choreographed hairline -> meta -> split headline -> action
 * - [data-split]: line-masked text reveal via GSAP SplitText (after fonts ready)
 * - [data-clip-reveal]: inset(100% 0 0 0) -> inset(0%) image/block mask reveal
 * - [data-reveal]: subtle fade + y reveal (staggers children if [data-reveal-group])
 * - [data-stagger-in]: post-route-transition above-the-fold entrance items
 */
export function useReveal<T extends HTMLElement>({
  afterRouteTransition = false,
}: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const scope = ref.current;
    if (!scope) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    const init = async () => {
      const elapsed = msSinceRouteTransition();
      const recentRouteNav = afterRouteTransition && elapsed < 2500;

      if (!recentRouteNav) {
        await waitForScrollIntent();
      }
      if (cancelled) return;
      const [{ gsap, SplitText }] = await Promise.all([loadGsap(), document.fonts.ready]);
      if (cancelled) return;

      const splits: { revert: () => void }[] = [];

      const ctx = gsap.context(() => {
        // 0. Post-route-transition above-the-fold entrance (case study after cover lands)
        if (recentRouteNav) {
          const entranceNodes = Array.from(
            scope.querySelectorAll<HTMLElement>("[data-stagger-in]"),
          );
          if (entranceNodes.length > 0) {
            const hasVt = "startViewTransition" in document && !reduced;
            const landingDelaySec = hasVt
              ? Math.max(0, (durMs.vt * 0.62 - msSinceRouteTransition()) / 1000)
              : 0;

            entranceNodes.forEach((el, idx) => {
              const offset = reduced ? 0 : landingDelaySec + idx * stagger;

              if (el.hasAttribute("data-header-line")) {
                if (reduced) {
                  gsap.from(el, {
                    opacity: 0,
                    duration: dur.reduced,
                    ease: "power1.out",
                    clearProps: "opacity",
                  });
                } else {
                  gsap.from(el, {
                    scaleX: 0,
                    delay: offset,
                    duration: dur.hairline,
                    ease: gsapEase.out,
                    willChange: "transform",
                    clearProps: "transform,willChange",
                  });
                }
                return;
              }

              if (el.hasAttribute("data-split")) {
                if (reduced) {
                  gsap.from(el, {
                    opacity: 0,
                    duration: dur.reduced,
                    ease: "power1.out",
                    clearProps: "opacity",
                  });
                  return;
                }
                let played = false;
                const split = SplitText.create(el, {
                  type: "lines",
                  mask: "lines",
                  aria: "auto",
                  autoSplit: true,
                  onSplit(self) {
                    self.masks.forEach((mask) => {
                      const node = mask as HTMLElement;
                      node.style.paddingBottom = "0.18em";
                      node.style.marginBottom = "-0.18em";
                    });
                    if (played) return;
                    return gsap.from(self.lines, {
                      yPercent: 115,
                      opacity: 0,
                      delay: offset,
                      duration: dur.reveal,
                      stagger,
                      ease: gsapEase.out,
                      willChange: "transform,opacity",
                      clearProps: "transform,opacity,willChange",
                      onComplete: () => {
                        played = true;
                      },
                    });
                  },
                });
                splits.push(split);
                return;
              }

              if (el.hasAttribute("data-reveal-group")) {
                const items = el.querySelectorAll<HTMLElement>(":scope > [data-reveal-item]");
                if (!items.length) return;
                gsap.from(items, {
                  opacity: 0,
                  y: reduced ? 0 : 14,
                  delay: offset,
                  duration: reduced ? dur.reduced : dur.reveal,
                  stagger: reduced ? 0 : stagger,
                  ease: reduced ? "power1.out" : gsapEase.out,
                  willChange: reduced ? "opacity" : "transform,opacity",
                  clearProps: "opacity,transform,willChange",
                });
                return;
              }

              gsap.from(el, {
                opacity: 0,
                y: reduced ? 0 : 14,
                delay: offset,
                duration: reduced ? dur.reduced : dur.reveal,
                ease: reduced ? "power1.out" : gsapEase.out,
                willChange: reduced ? "opacity" : "transform,opacity",
                clearProps: "opacity,transform,willChange",
              });
            });
          }
        }

        // 1. Choreographed section headers: hairline -> labels -> headline -> action (0.06s stagger)
        scope.querySelectorAll<HTMLElement>("[data-section-header]").forEach((header) => {
          const line = header.querySelector<HTMLElement>("[data-header-line]");
          const metas = header.querySelectorAll<HTMLElement>("[data-header-meta]");
          const title = header.querySelector<HTMLElement>("[data-split]");
          const action = header.querySelector<HTMLElement>("[data-header-action]");
          const trigger = { trigger: header, start: "top 88%", once: true };

          if (reduced) {
            const targets = [line, ...Array.from(metas), title, action].filter(
              (n): n is HTMLElement => Boolean(n),
            );
            if (targets.length) {
              gsap.from(targets, {
                opacity: 0,
                duration: dur.reduced,
                ease: "power1.out",
                clearProps: "opacity",
                scrollTrigger: trigger,
              });
            }
            return;
          }

          let step = 0;

          if (line) {
            gsap.from(line, {
              scaleX: 0,
              delay: step * stagger,
              duration: dur.hairline,
              ease: gsapEase.out,
              willChange: "transform",
              clearProps: "transform,willChange",
              scrollTrigger: trigger,
            });
            step += 1;
          }

          if (metas.length) {
            gsap.from(metas, {
              opacity: 0,
              y: 12,
              delay: step * stagger,
              duration: dur.reveal,
              ease: gsapEase.out,
              willChange: "transform,opacity",
              clearProps: "opacity,transform,willChange",
              scrollTrigger: trigger,
            });
            step += 1;
          }

          if (title) {
            const titleDelay = step * stagger;
            let played = false;
            const split = SplitText.create(title, {
              type: "lines",
              mask: "lines",
              aria: "auto",
              autoSplit: true,
              onSplit(self) {
                self.masks.forEach((mask) => {
                  const node = mask as HTMLElement;
                  node.style.paddingBottom = "0.18em";
                  node.style.marginBottom = "-0.18em";
                });
                if (played) return;
                return gsap.from(self.lines, {
                  yPercent: 120,
                  delay: titleDelay,
                  duration: dur.reveal,
                  stagger,
                  ease: gsapEase.out,
                  willChange: "transform",
                  clearProps: "transform,willChange",
                  scrollTrigger: trigger,
                  onComplete: () => {
                    played = true;
                  },
                });
              },
            });
            splits.push(split);
            step += 1;
          }

          if (action) {
            gsap.from(action, {
              opacity: 0,
              y: 12,
              delay: step * stagger,
              duration: dur.reveal,
              ease: gsapEase.out,
              willChange: "transform,opacity",
              clearProps: "opacity,transform,willChange",
              scrollTrigger: trigger,
            });
          }
        });

        // 2. Standalone split-line headings (outside [data-section-header] and [data-stagger-in])
        scope.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          if (el.closest("[data-section-header]")) return;
          if (el.hasAttribute("data-stagger-in")) return;

          if (reduced) {
            gsap.from(el, {
              opacity: 0,
              duration: dur.reduced,
              ease: "power1.out",
              clearProps: "opacity",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            });
            return;
          }

          let played = false;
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
              if (played) return;
              return gsap.from(self.lines, {
                yPercent: 120,
                duration: dur.reveal,
                stagger,
                ease: gsapEase.out,
                willChange: "transform",
                clearProps: "transform,willChange",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
                onComplete: () => {
                  played = true;
                },
              });
            },
          });
          splits.push(split);
        });

        // 3. Clip-path image/frame reveals
        scope.querySelectorAll<HTMLElement>("[data-clip-reveal]").forEach((el) => {
          if (reduced) {
            gsap.from(el, {
              opacity: 0,
              duration: dur.reduced,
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
              duration: dur.clip,
              ease: gsapEase.out,
              willChange: "clip-path",
              clearProps: "clipPath,willChange",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        // 4. Staggered groups
        scope.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
          if (group.hasAttribute("data-stagger-in")) return;
          const items = group.querySelectorAll<HTMLElement>(":scope > [data-reveal-item]");
          if (!items.length) return;
          gsap.from(items, {
            opacity: 0,
            y: reduced ? 0 : 18,
            duration: reduced ? dur.reduced : dur.reveal,
            stagger: reduced ? 0 : stagger,
            ease: reduced ? "power1.out" : gsapEase.out,
            willChange: reduced ? "opacity" : "transform,opacity",
            clearProps: "opacity,transform,willChange",
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          });
        });

        // 5. Standalone reveal blocks
        scope.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          if (el.hasAttribute("data-stagger-in")) return;
          gsap.from(el, {
            opacity: 0,
            y: reduced ? 0 : 16,
            duration: reduced ? dur.reduced : dur.reveal,
            ease: reduced ? "power1.out" : gsapEase.out,
            willChange: reduced ? "opacity" : "transform,opacity",
            clearProps: "opacity,transform,willChange",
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
  }, [afterRouteTransition, reduced]);

  return ref;
}
