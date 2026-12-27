import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyNoteLinkButton } from "@/components/notes/copy-note-link";
import { ArrowLeft } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { RevealScope } from "@/components/ui/reveal-scope";
import { profile } from "@/content/profile";
import {
  formatNoteDate,
  getAllPublishedNoteSlugs,
  getPublishedNoteBySlug,
  loadNote,
} from "@/lib/notes";
import { getReadingTimeMinutes } from "@/lib/reading-time";
import { jsonLdScript } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPublishedNoteSlugs();
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const note = getPublishedNoteBySlug(slug);
  if (!note) return {};

  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/notes/${note.slug}` },
    openGraph: {
      type: "article",
      url: `${profile.url}/notes/${note.slug}`,
      title: `${note.title} · ${profile.name}`,
      description: note.summary,
      publishedTime: note.date,
    },
    twitter: {
      card: "summary_large_image",
      title: `${note.title} · ${profile.name}`,
      description: note.summary,
    },
  };
}

export default async function NoteDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const loaded = await loadNote(slug);
  if (!loaded) notFound();

  const { item, Content } = loaded;
  const readingMinutes = await getReadingTimeMinutes("notes", slug);
  const canonicalUrl = `${profile.url}/notes/${item.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.summary,
    datePublished: item.date,
    author: { "@type": "Person", name: profile.name, url: profile.url },
    url: canonicalUrl,
    keywords: item.tags.join(", "),
  };

  return (
    <article className="pt-[calc(var(--header-h)+3rem)] pb-16 sm:pt-[calc(var(--header-h)+4.5rem)]">
      <ReadingProgress targetSelector="article" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd) }}
      />

      <RevealScope afterRouteTransition>
        <header className="container-x">
          <div className="relative pb-5">
            <div data-stagger-in className="grid-layout items-baseline gap-y-4">
              <div className="col-span-2 lg:col-span-3">
                <NavLink
                  href="/notes"
                  className="group inline-flex min-h-11 items-center gap-2 label-mono text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg focus-visible:text-fg"
                >
                  <ArrowLeft className="size-3.5 transition-transform duration-[var(--dur-mark)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:-translate-x-1 motion-safe:fine:group-hover:-translate-x-1" />
                  <span className="link-wipe">All Notes</span>
                </NavLink>
              </div>
              <p className="col-span-2 text-right label-mono text-muted sm:col-span-6 lg:col-span-3 lg:col-start-10">
                <time dateTime={item.date}>{formatNoteDate(item.date)}</time> · {readingMinutes} min
                read
              </p>
            </div>
            <div
              aria-hidden
              data-header-line
              data-stagger-in
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-line"
            />
          </div>

          <div className="mt-10 grid-layout gap-y-6 sm:mt-14">
            <h1 data-split data-stagger-in className="col-span-full text-h2 lg:col-span-9">
              {item.title}
            </h1>
            <p
              data-reveal
              data-stagger-in
              className="col-span-full max-w-[58ch] text-lead text-muted lg:col-span-8"
            >
              {item.summary}
            </p>
            <div
              data-reveal
              data-stagger-in
              className="col-span-full flex flex-wrap items-center justify-between gap-4"
            >
              {item.tags.length > 0 ? (
                <p className="label-mono text-muted">{item.tags.join(" · ")}</p>
              ) : (
                <span />
              )}
              <CopyNoteLinkButton url={canonicalUrl} />
            </div>
          </div>
        </header>

        <div className="container-x mt-12 border-t border-line pt-12 sm:mt-16 sm:pt-16">
          <div className="grid-layout">
            <div data-reveal className="col-span-full space-y-6 lg:col-span-8 lg:col-start-3">
              <Content />
            </div>
          </div>
        </div>
      </RevealScope>
    </article>
  );
}
