import type { ComponentType } from "react";
import { notes, type NoteItem } from "@/content/notes";

const noteLoaders: Record<string, () => Promise<{ default: ComponentType }>> = {};

export type LoadedNote = {
  item: NoteItem;
  Content: ComponentType;
};

export function getPublishedNotes(): NoteItem[] {
  return notes
    .filter((note) => note.published)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPublishedNoteBySlug(slug: string): NoteItem | undefined {
  return getPublishedNotes().find((note) => note.slug === slug);
}

export function getAllPublishedNoteSlugs(): { slug: string }[] {
  return getPublishedNotes().map((note) => ({ slug: note.slug }));
}

export function formatNoteDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export async function loadNote(slug: string): Promise<LoadedNote | null> {
  const item = getPublishedNoteBySlug(slug);
  const loader = noteLoaders[slug];
  if (!item || !loader) return null;

  const mod = await loader();
  return { item, Content: mod.default };
}
