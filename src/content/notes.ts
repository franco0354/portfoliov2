/**
 * Technical notes registry (E6).
 * Keep `published: false` on drafts until owner-authored body text is ready.
 * Unpublished entries stay excluded from routes, index, sitemap, RSS and nav.
 */
export type NoteItem = {
  slug: string;
  title: string;
  summary: string;
  /** ISO calendar date (YYYY-MM-DD). */
  date: string;
  tags: string[];
  published: boolean;
};

export const notes: NoteItem[] = [];

export const hasPublishedNotes = notes.some((note) => note.published);
