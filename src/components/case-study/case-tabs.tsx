"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { GitHubStarsButton } from "@/components/ui/github-stars-button";
import { ArrowUpRight } from "@/components/ui/icons";
import { NumberTicker } from "@/components/ui/motion/number-ticker";
import { LocalPreviewLink } from "@/components/ui/preview-link-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { isPlaceholderMedia, type WorkItem } from "@/content/work";
import type { ProjectStructureData } from "@/content/work-structure";
import { onGsapReady } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const LazyProjectStructure = dynamic(
  () => import("@/components/case-study/project-structure").then((mod) => mod.ProjectStructure),
  { ssr: true },
);

export interface CaseTabsProps {
  item: WorkItem;
  readingMinutes: number;
  stars: number | null;
  structure?: ProjectStructureData;
}

/**
 * Overview & Architecture dossier tabs mounted above `.case-study-grid`.
 * Uses `forceMount` on both panels so SSR and no-JS keep full metadata and
 * project structure readable, while `<Content />` remains continuously rendered below.
 */
export function CaseTabs({ item, readingMinutes, stars, structure }: CaseTabsProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value);
    onGsapReady(({ ScrollTrigger }) => {
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      onGsapReady(({ ScrollTrigger }) => {
        ScrollTrigger.refresh();
      });
    }, 420);
  }, []);

  const previewCover = !isPlaceholderMedia(item.cover) ? item.cover : undefined;

  return (
    <div className="container-x mt-10 sm:mt-12">
      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        withLayoutHighlight={true}
        className="border-y border-line py-7"
      >
        {structure && (
          <div data-requires-js className="flex flex-wrap items-center justify-between gap-4 pb-2">
            <TabsList useLayoutId={true} aria-label="Project dossier views">
              <TabsTrigger value="overview">Overview &amp; Stack</TabsTrigger>
              <TabsTrigger value="structure">Project Structure</TabsTrigger>
            </TabsList>
            <span className="hidden label-mono text-muted sm:inline">
              {activeTab === "overview" ? "Metadata & links" : "Architecture tree"}
            </span>
          </div>
        )}

        <TabsContent value="overview" forceMount>
          <dl className="space-y-6">
            <div className="grid-layout gap-y-6">
              <div className="col-span-2 sm:col-span-4 lg:col-span-3">
                <dt className="label-mono text-muted">Role</dt>
                <dd className="mt-2 text-sm text-fg">{item.role}</dd>
              </div>

              <div className="col-span-2 sm:col-span-4 lg:col-span-3 lg:col-start-4">
                <dt className="label-mono text-muted">Timeline</dt>
                <dd className="mt-2 text-sm text-fg">{item.timeline}</dd>
              </div>

              <div className="col-span-2 sm:col-span-4 lg:col-span-4 lg:col-start-7">
                <dt className="label-mono text-muted">Team</dt>
                <dd className="mt-2 text-sm text-fg">{item.team}</dd>
              </div>

              <div className="col-span-2 sm:col-span-4 lg:col-span-2 lg:col-start-11 lg:text-right">
                <dt className="label-mono text-muted">Reading</dt>
                <dd className="mt-2 label-mono text-fg">
                  <NumberTicker value={readingMinutes} /> min read
                </dd>
              </div>
            </div>

            <div className="grid-layout items-center gap-y-5 border-t border-line pt-5">
              <div className="col-span-full lg:col-span-7">
                <dt className="label-mono text-muted">Stack</dt>
                <dd className="mt-2 label-mono text-fg">{item.stack.join(" · ")}</dd>
              </div>

              <div className="col-span-full flex flex-wrap items-center gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
                <dt className="sr-only">Links</dt>
                {item.live && (
                  <dd>
                    <LocalPreviewLink
                      href={item.live}
                      title={item.title}
                      description={item.summary}
                      meta="Live deployment"
                      image={previewCover}
                      imageAlt={item.coverAlt}
                      triggerClassName={cn(
                        buttonVariants({ variant: "primary", size: "default" }),
                        "group",
                      )}
                    >
                      <span>Live</span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-[var(--dur-mark)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:fine:group-hover:translate-x-0.5 motion-safe:fine:group-hover:-translate-y-0.5" />
                    </LocalPreviewLink>
                  </dd>
                )}
                {item.github && (
                  <dd>
                    <GitHubStarsButton href={item.github} stars={stars} projectSlug={item.slug} />
                  </dd>
                )}
              </div>
            </div>
          </dl>
        </TabsContent>

        {structure && (
          <TabsContent value="structure" forceMount className="pt-2">
            <LazyProjectStructure structure={structure} />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
