"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ViewToggle, type WorkView } from "@/components/sections/work/view-toggle";
import { WorkCarousel } from "@/components/sections/work/work-carousel";
import type { TagOption } from "@/components/sections/work/work-filter";
import { Button } from "@/components/ui/button";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { workItems } from "@/content/work";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { onGsapReady } from "@/lib/gsap";
import { cssEase, durMs } from "@/lib/motion";

const loadWorkIndex = () =>
  import("@/components/sections/work/work-index").then((mod) => mod.WorkIndex);

const WorkIndex = dynamic(loadWorkIndex);

const WorkFilter = dynamic(
  () => import("@/components/sections/work/work-filter").then((mod) => mod.WorkFilter),
  {
    ssr: false,
    loading: () => <div data-requires-js aria-hidden className="container-x mb-8 min-h-11" />,
  },
);

function buildTagOptions(): TagOption[] {
  const counts = new Map<string, number>();
  for (const item of workItems) {
    for (const tag of item.stack) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([value, count]) => ({ value, count }));
}

const tagOptions = buildTagOptions();

/**
 * 02 Selected Work. Pairs a searchable stack MultiSelect filter, an editorial
 * horizontal Embla carousel, and a scannable Index table view. View swaps
 * reserve stage height during exit to avoid CLS and refresh ScrollTrigger
 * strictly when the incoming entrance settles or filters update.
 */
export function SelectedWork() {
  const [activeView, setActiveView] = useState<WorkView>("carousel");
  const [renderedView, setRenderedView] = useState<WorkView>("carousel");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [switchSeq, setSwitchSeq] = useState(0);
  const reduced = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const transitionIdRef = useRef(0);
  const exitAnimRef = useRef<Animation | null>(null);
  const preloadedRef = useRef(false);
  const hasMountedFilterRef = useRef(false);

  const filteredItems = useMemo(() => {
    if (selectedTags.length === 0) return workItems;
    return workItems.filter((item) => selectedTags.every((tag) => item.stack.includes(tag)));
  }, [selectedTags]);

  const filteredKey = useMemo(
    () => filteredItems.map((item) => item.slug).join("|"),
    [filteredItems],
  );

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
    if (!hasMountedFilterRef.current) {
      hasMountedFilterRef.current = true;
      return;
    }
    const frame = requestAnimationFrame(() => {
      if (stageRef.current) stageRef.current.style.minHeight = "";
      refreshScrollTrigger();
    });
    return () => cancelAnimationFrame(frame);
  }, [filteredKey, refreshScrollTrigger]);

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
              duration: durMs.micro,
              easing: cssEase.out,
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

      const exitMs = Math.round(reduced ? durMs.reduced * 0.7 : durMs.micro * 0.9);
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
          easing: reduced ? "ease-out" : cssEase.inOut,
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

        <div className="mt-10 sm:mt-12">
          <WorkFilter
            options={tagOptions}
            selected={selectedTags}
            onChange={setSelectedTags}
            filteredCount={filteredItems.length}
            totalCount={workItems.length}
          />

          <div ref={stageRef} data-reveal>
            <div ref={contentRef}>
              {filteredItems.length === 0 ? (
                <div className="container-x">
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-start justify-between gap-6 rounded-md border border-line bg-surface p-8 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-2">
                      <p className="font-display text-lead font-medium text-fg">
                        No projects match those tags. Clear a filter to see more.
                      </p>
                      <p className="label-mono text-muted">
                        Active filter: {selectedTags.join(" + ")}
                      </p>
                    </div>
                    <Button type="button" variant="primary" onClick={() => setSelectedTags([])}>
                      Clear filters
                    </Button>
                  </div>
                </div>
              ) : renderedView === "carousel" ? (
                <WorkCarousel
                  items={filteredItems}
                  animateEntrance={switchSeq > 0}
                  onMounted={handleViewMounted}
                  onEnterComplete={handleViewEnterComplete}
                />
              ) : (
                <WorkIndex
                  items={filteredItems}
                  onMounted={handleViewMounted}
                  onEnterComplete={handleViewEnterComplete}
                />
              )}
            </div>
          </div>
        </div>
      </RevealScope>
    </section>
  );
}
