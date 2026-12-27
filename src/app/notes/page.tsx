import type { Metadata } from "next";
import { NotesFilterHost } from "@/components/notes/notes-filter-host";
import { ArrowRight } from "@/components/ui/icons";
import { AnimatedArrowIcon } from "@/components/ui/motion/animate-icon";
import { NavLink } from "@/components/ui/nav-link";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/content/profile";
import { formatNoteDate, getPublishedNotes } from "@/lib/notes";

const notesDescription = `Engineering notes and architecture write-ups by ${profile.name}.`;

export const metadata: Metadata = {
  title: "Notes",
  description: notesDescription,
  alternates: {
    canonical: "/notes",
    types: {
      "application/rss+xml": [{ url: "/notes/rss.xml", title: `${profile.name} · Notes` }],
    },
  },
  openGraph: {
    type: "website",
    url: `${profile.url}/notes`,
    title: `Notes · ${profile.name}`,
    description: notesDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `Notes · ${profile.name}`,
    description: notesDescription,
  },
};

export default function NotesIndexPage() {
  const published = getPublishedNotes();
  const serialized = published.map((note) => ({
    ...note,
    formattedDate: formatNoteDate(note.date),
  }));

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
                  No notes published yet; browse the case studies for architecture write-ups.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <NavLink
                    href="/#work"
                    className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm border border-line-strong bg-transparent px-4 py-2.5 font-mono text-mono tracking-[0.08em] text-fg uppercase transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink fine:hover:border-fg fine:hover:bg-surface"
                  >
                    <span>View selected work</span>
                    <AnimatedArrowIcon
                      direction="right"
                      className="text-accent-ink transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-1 motion-safe:fine:group-hover:translate-x-1"
                    />
                  </NavLink>
                  <a
                    href="/notes/rss.xml"
                    className="group inline-flex min-h-11 items-center gap-2 px-2 label-mono text-muted transition-colors hover:text-fg focus-visible:text-fg"
                  >
                    <span className="link-wipe">RSS Feed</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <>
              <NotesFilterHost notes={serialized} />

              {/* Static SSR list shown when JS is disabled */}
              <ol className="hidden border-t border-line [html:not(.js)_&]:block">
                {serialized.map((note) => (
                  <li key={note.slug} className="border-b border-line">
                    <NavLink
                      href={`/notes/${note.slug}`}
                      className="group grid-layout items-baseline gap-y-2 py-7 transition-colors duration-[var(--dur-micro)] hover:bg-surface/40"
                    >
                      <time
                        dateTime={note.date}
                        className="col-span-full label-mono text-muted lg:col-span-2"
                      >
                        {note.formattedDate}
                      </time>
                      <div className="col-span-full space-y-2 lg:col-span-8 lg:col-start-3">
                        <h3 className="font-display text-lead font-medium text-fg">{note.title}</h3>
                        <p className="max-w-[65ch] text-sm text-muted sm:text-base">
                          {note.summary}
                        </p>
                        {note.tags.length > 0 && (
                          <p className="label-mono text-muted">{note.tags.join(" · ")}</p>
                        )}
                      </div>
                      <div className="col-span-full flex items-center lg:col-span-2 lg:col-start-11 lg:justify-end">
                        <ArrowRight className="size-4 text-muted" />
                      </div>
                    </NavLink>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </RevealScope>
    </section>
  );
}
