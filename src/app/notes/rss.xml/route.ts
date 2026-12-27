import { profile } from "@/content/profile";
import { getPublishedNotes } from "@/lib/notes";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const published = getPublishedNotes();
  const feedUrl = `${profile.url}/notes/rss.xml`;
  const siteUrl = `${profile.url}/notes`;
  const latestDate = published[0]?.date;

  const itemsXml = published
    .map((note) => {
      const link = `${profile.url}/notes/${note.slug}`;
      const pubDate = new Date(`${note.date}T00:00:00Z`).toUTCString();
      const categories = note.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(note.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <description>${escapeXml(note.summary)}</description>`,
        categories,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(`${profile.name} · Notes`)}</title>`,
    `    <link>${escapeXml(siteUrl)}</link>`,
    `    <description>${escapeXml(`Engineering notes and architecture write-ups by ${profile.name}.`)}</description>`,
    "    <language>en</language>",
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    latestDate
      ? `    <lastBuildDate>${new Date(`${latestDate}T00:00:00Z`).toUTCString()}</lastBuildDate>`
      : "",
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ]
    .filter((line, index, arr) => line !== "" || index === arr.length - 1)
    .join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
