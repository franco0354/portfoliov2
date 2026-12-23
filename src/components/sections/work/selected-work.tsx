"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ViewToggle, type WorkView } from "@/components/sections/work/view-toggle";
import { WorkCarousel } from "@/components/sections/work/work-carousel";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { workItems } from "@/content/work";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { onGsapReady } from "@/lib/gsap";
import { dur } from "@/lib/motion";

const loadWorkIndex = () =>
  import("@/components/sections/work/work-index").then((mod) => mod.WorkIndex);

const WorkIndex = dynamic(loadWorkIndex);

/**
 * 02 Selected Work. Pairs an editorial horizontal Embla carousel with a
 * scannable Index table view. View swaps reserve stage height during exit to
 * avoid CLS and refresh ScrollTrigger strictly when the incoming entrance settles.
 */
export function SelectedWork() {
  const [activeView, setActiveView] = useState<WorkView>("carousel");
  const [renderedView, setRenderedView] = useState<WorkView>("carousel");
  const [switchSeq, setSwitchSeq] = useState(0);
  const reduced = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const transitionIdRef = useRef(0);
  const exitAnimRef = useRef<Animation | null>(null);
  const preloadedRef = useRef(false);

  const preloadIndex = useCallback((view: WorkView) => {
    if (view === "index" && !preloadedRef.current) {
      preloadedRef.current = true;
      void loadWorkIndex();
    }
  }, []);

  const refreshScrollTrigger = useCallback(() => {
    onGsapReady(({ ScrollTrigger }) => ScrollTrigger.refresh());
  }, []);

  const handleViewMounted = useCallback(() => {
    const stage = stageRef.current;
    if (stage) stage.style.minHeight = "";
  }, []);

  const handleViewEnterComplete = useCallback(() => {
    refreshScrollTrigger();
  }, [refreshScrollTrigger]);

  useEffect(() => {
    return () => {
      exitAnimRef.current?.cancel();
    };
  }, []);

  const handleViewChange = useCallback(
    (next: WorkView) => {
      if (next === activeView) return;
      preloadIndex(next);
      setActiveView(next);

      const id = ++transitionIdRef.current;
      exitAnimRef.current?.cancel();
      exitAnimRef.current = null;

      const stage = stageRef.current;
      const content = contentRef.current;

      // Rapid toggle back to the still-mounted view before exit finishes: settle smoothly back in.
      if (next === renderedView) {
        if (content) {
          const recover = content.animate(
            [
              { opacity: Number(getComputedStyle(content).opacity) || 0 },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            {
              duration: Math.round(dur.micro * 1000),
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "none",
            },
          );
          exitAnimRef.current = recover;
          void recover.finished
            .then(() => {
              if (transitionIdRef.current !== id) return;
              content.style.willChange = "";
              if (stage) stage.style.minHeight = "";
            })
            .catch(() => {});
        } else if (stage) {
          stage.style.minHeight = "";
        }
        return;
      }

      if (stage) {
        stage.style.minHeight = `${stage.offsetHeight}px`;
      }

      if (!content || typeof content.animate !== "function") {
        setRenderedView(next);
        setSwitchSeq((n) => n + 1);
        return;
      }

      const exitMs = Math.round((reduced ? dur.reduced * 0.7 : dur.micro * 0.9) * 1000);
      content.style.willChange = reduced ? "opacity" : "transform, opacity";

      const anim = content.animate(
        reduced
          ? [{ opacity: 1 }, { opacity: 0 }]
          : [
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
              { opacity: 0, transform: "translate3d(0, -8px, 0)" },
            ],
        {
          duration: exitMs,
          easing: reduced ? "ease-out" : "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards",
        },
      );

      exitAnimRef.current = anim;

      void anim.finished
        .then(() => {
          if (transitionIdRef.current !== id) return;
          anim.cancel();
          content.style.willChange = "";
          exitAnimRef.current = null;
          setRenderedView(next);
          setSwitchSeq((n) => n + 1);
        })
        .catch(() => {});
    },
    [activeView, preloadIndex, reduced, renderedView],
  );

  return (
    <section id="work" aria-labelledby="work-title" className="pt-section">
      <RevealScope>
        <SectionHeader
          id="work"
          index="02"
          label="Selected Work"
          aside="2024 — 2026"
          title="Six builds, shipped end to end."
          action={
            <ViewToggle view={activeView} onChange={handleViewChange} onIntent={preloadIndex} />
          }
        />

        <div ref={stageRef} data-reveal className="mt-10 sm:mt-12">
          <div ref={contentRef}>
            {renderedView === "carousel" ? (
              <WorkCarousel
                items={workItems}
                animateEntrance={switchSeq > 0}
                onMounted={handleViewMounted}
                onEnterComplete={handleViewEnterComplete}
              />
            ) : (
              <WorkIndex
                items={workItems}
                onMounted={handleViewMounted}
                onEnterComplete={handleViewEnterComplete}
              />
            )}
          </div>
        </div>
      </RevealScope>
    </section>
  );
}
