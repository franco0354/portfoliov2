import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { workItems } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: profile.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...workItems.map((item) => ({
      url: `${profile.url}/work/${item.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
