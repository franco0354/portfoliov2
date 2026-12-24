import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { workItems } from "@/content/work";
import { getPublishedNotes } from "@/lib/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const publishedNotes = getPublishedNotes();

  return [
    {
      url: profile.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${profile.url}/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...workItems.map((item) => ({
      url: `${profile.url}/work/${item.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...(publishedNotes.length > 0
      ? [
          {
            url: `${profile.url}/notes`,
            lastModified: new Date(`${publishedNotes[0].date}T00:00:00Z`),
            changeFrequency: "weekly" as const,
            priority: 0.7,
          },
          ...publishedNotes.map((note) => ({
            url: `${profile.url}/notes/${note.slug}`,
            lastModified: new Date(`${note.date}T00:00:00Z`),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          })),
        ]
      : []),
  ];
}
