import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { workItems } from "@/content/work";
import { getPublishedNotes } from "@/lib/notes";

function latestIsoDate(dates: string[]): string {
  return [...dates].sort().at(-1) ?? profile.updated;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedNotes = getPublishedNotes();
  const workDates = workItems.map((item) => item.updated);
  const noteDates = publishedNotes.map((note) => note.date);

  const homeUpdated = latestIsoDate([profile.updated, ...workDates, ...noteDates]);
  const resumeUpdated = latestIsoDate([profile.updated, ...workDates]);

  return [
    {
      url: profile.url,
      lastModified: homeUpdated,
    },
    {
      url: `${profile.url}/resume`,
      lastModified: resumeUpdated,
    },
    ...workItems.map((item) => ({
      url: `${profile.url}/work/${item.slug}`,
      lastModified: item.updated,
    })),
    ...(publishedNotes.length > 0
      ? [
          {
            url: `${profile.url}/notes`,
            lastModified: latestIsoDate(noteDates),
          },
          ...publishedNotes.map((note) => ({
            url: `${profile.url}/notes/${note.slug}`,
            lastModified: note.date,
          })),
        ]
      : []),
  ];
}
