import type { ComponentType } from "react";
import { workGalleries, type WorkMedia } from "@/content/work-gallery";
import { getNextWork, getWorkBySlug, workItems, type WorkItem } from "@/content/work";

const mdxLoaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  "enrolla-analytics": () => import("@/content/work/enrolla-analytics.mdx"),
  reboluzyon: () => import("@/content/work/reboluzyon.mdx"),
  "pinoy-code-x": () => import("@/content/work/pinoy-code-x.mdx"),
  "messenger-app": () => import("@/content/work/messenger-app.mdx"),
  "weather-dashboard": () => import("@/content/work/weather-dashboard.mdx"),
  "todo-list": () => import("@/content/work/todo-list.mdx"),
};

export type CaseStudy = {
  item: WorkItem;
  gallery: WorkMedia[];
  next: WorkItem;
  Content: ComponentType;
};

export function getAllWorkSlugs() {
  return workItems.map((item) => ({ slug: item.slug }));
}

export async function loadCaseStudy(slug: string): Promise<CaseStudy | null> {
  const item = getWorkBySlug(slug);
  const loader = mdxLoaders[slug];
  if (!item || !loader) return null;

  const mod = await loader();
  return {
    item,
    gallery: workGalleries[slug] ?? [
      { src: item.cover, alt: item.coverAlt, caption: item.summary },
    ],
    next: getNextWork(slug),
    Content: mod.default,
  };
}
