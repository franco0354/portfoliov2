import type { Metadata } from "next";
import { ArrowRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/content/profile";
import { formatNoteDate, getPublishedNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes",
  description: `Engineering notes and write-ups from ${profile.name}.`,
  alternates: {
    canonical: "/notes",
    types: {
      "application/rss+xml": [{ url: "/notes/rss.xml", title: `${profile.name} — Notes` }],
    },
  },
  openGraph: {
    type: "website",
    url: `${profile.url}/notes`,
    title: `Notes · ${profile.name}`,
    description: `Engineering notes and write-ups from ${profile.name}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Notes · ${profile.name}`,
    description: `Engineering notes and write-ups from ${profile.name}.`,
  },
};

export default function NotesIndexPage() {
  const published = getPublishedNotes();

  return (
    <section
      aria-labelledby="notes-title"
      className="pt-[calc(var(--header-h)+3rem)] pb-12 sm:pt-[calc(var(--header-h)+4.5rem)]"
    >
      <RevealScope afterRouteTransition>
        <SectionHeader
          id="notes"
          index="01"
          label="Notes"
          aside="RSS · /notes/rss.xml"
          title="Engineering notes."
        />

        <div className="container-x mt-10 sm:mt-12 lg:mt-14">
          {published.length === 0 ? (
            <div data-reveal className="grid-layout border-y border-line py-12">
              <p className="col-span-full label-mono text-muted lg:col-span-2">00 Entries</p>
              <div className="col-span-full space-y-5 lg:col-span-8 lg:col-start-3">
                <p className="max-w-[56ch] text-lead text-muted">
                  No notes published yet. Case studies carry the detailed architecture write-ups in
                  the meantime.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <NavLink
                    href="/#work"
                    className="group inline-flex items-center gap-2 label-mono text-fg"
                  >
                    <span className="link-wipe">Selected Work</span>
                    <ArrowRight className="size-3.5 text-accent-ink transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-hover:translate-x-1" />
                  </NavLink>
                  <a
                    href="/notes/rss.xml"
                    className="group inline-flex items-center gap-2 label-mono text-muted transition-colors hover:text-fg"
                  >
                    <span className="link-wipe">RSS Feed</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <ol data-reveal-group className="border-t border-line">
              {published.map((note) => (
                <li key={note.slug} data-reveal-item className="border-b border-line">
                  <NavLink
                    href={`/notes/${note.slug}`}
                    className="group grid-layout items-baseline gap-y-2 py-7 transition-colors duration-[var(--dur-micro)] hover:bg-surface/40"
                  >
                    <time
                      dateTime={note.date}
                      className="col-span-full label-mono text-muted lg:col-span-2"
                    >
                      {formatNoteDate(note.date)}
                    </time>
                    <div className="col-span-full space-y-2 lg:col-span-8 lg:col-start-3">
                      <h3 className="font-display text-lead font-medium text-fg transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-1 motion-safe:fine:group-hover:translate-x-1">
                        {note.title}
                      </h3>
                      <p className="max-w-[65ch] text-sm text-muted sm:text-base">{note.summary}</p>
                      {note.tags.length > 0 && (
                        <p className="label-mono text-muted">{note.tags.join(" · ")}</p>
                      )}
                    </div>
                    <div className="col-span-full flex items-center lg:col-span-2 lg:col-start-11 lg:justify-end">
                      <ArrowRight className="size-4 text-muted transition-[transform,color] duration-[var(--dur-row)] ease-[var(--ease-out-expo)] group-focus-visible:text-accent-ink motion-safe:group-focus-visible:translate-x-1 fine:group-hover:text-accent-ink motion-safe:fine:group-hover:translate-x-1" />
                    </div>
                  </NavLink>
                </li>
              ))}
            </ol>
          )}
        </div>
      </RevealScope>
    </section>
  );
}
