"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ViewToggle, type WorkView } from "@/components/sections/work/view-toggle";
import { WorkCarousel } from "@/components/sections/work/work-carousel";
import { RevealScope } from "@/components/ui/reveal-scope";
import { workItems } from "@/content/work";
import { onGsapReady } from "@/lib/gsap";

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
        <div key={view} className="view-fade">
          {view === "carousel" ? (
            <WorkCarousel items={workItems} />
          ) : (
            <WorkIndex items={workItems} />
          )}
        </div>
      </div>
    </section>
  );
}
