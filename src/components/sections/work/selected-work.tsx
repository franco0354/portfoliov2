"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ViewToggle, type WorkView } from "@/components/sections/work/view-toggle";
import { WorkCarousel } from "@/components/sections/work/work-carousel";
import { RevealScope } from "@/components/ui/reveal-scope";
import { workItems } from "@/content/work";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { onGsapReady } from "@/lib/gsap";
import { ease } from "@/lib/motion";

const WorkIndex = dynamic(() =>
  import("@/components/sections/work/work-index").then((mod) => mod.WorkIndex),
);

/**
 * 02 Selected Work. Pairs an editorial horizontal Embla carousel with a
 * scannable Index table view. Switching views refreshes GSAP ScrollTrigger so
 * downstream section reveals stay accurate.
 */
export function SelectedWork() {
  const [view, setView] = useState<WorkView>("carousel");
  const reduced = useReducedMotion();
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const id = window.setTimeout(() => {
      onGsapReady(({ ScrollTrigger }) => ScrollTrigger.refresh());
    }, 360);
    return () => window.clearTimeout(id);
  }, [view]);

  return (
    <section id="work" aria-labelledby="work-title" className="pt-section">
      <RevealScope>
        <header className="container-x">
          <div className="grid-layout border-t border-line pt-5">
            <p className="col-span-1 label-mono text-muted lg:col-span-2">(02)</p>
            <p className="col-span-3 label-mono text-fg sm:col-span-4 lg:col-span-4 lg:col-start-3">
              Selected Work
            </p>
            <p className="hidden text-right label-mono text-muted sm:col-span-3 sm:col-start-6 sm:block lg:col-span-3 lg:col-start-10">
              2024 — 2026
            </p>
          </div>

          <div className="mt-12 grid-layout items-end gap-y-6 sm:mt-16 lg:mt-20">
            <h2
              id="work-title"
              data-split
              className="col-span-full text-h2 lg:col-span-7 lg:col-start-3"
            >
              Four builds, shipped end to end.
            </h2>

            <div className="col-span-full lg:col-span-3 lg:col-start-10 lg:justify-self-end">
              <ViewToggle view={view} onChange={setView} />
            </div>
          </div>
        </header>
      </RevealScope>

      <div className="mt-10 sm:mt-12">
        <AnimatePresence mode="wait" initial={false}>
          {view === "carousel" ? (
            <m.div
              key="carousel"
              initial={{ opacity: 0, y: reduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -8 }}
              transition={{ duration: reduced ? 0.25 : 0.4, ease: ease.out }}
            >
              <WorkCarousel items={workItems} />
            </m.div>
          ) : (
            <m.div
              key="index"
              initial={{ opacity: 0, y: reduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -8 }}
              transition={{ duration: reduced ? 0.25 : 0.4, ease: ease.out }}
            >
              <WorkIndex items={workItems} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
