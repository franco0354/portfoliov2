import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CaseGallery } from "@/components/case-study/gallery";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { NextProject } from "@/components/case-study/next-project";
import { SectionIndex } from "@/components/case-study/section-index";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { RevealScope } from "@/components/ui/reveal-scope";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { profile } from "@/content/profile";
import { getWorkBySlug, isPlaceholderMedia } from "@/content/work";
import { getReadingTimeMinutes } from "@/lib/reading-time";
import { jsonLdScript } from "@/lib/seo";
import { getAllWorkSlugs, loadCaseStudy } from "@/lib/work";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllWorkSlugs();
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) return {};

  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}` },
    openGraph: {
      type: "article",
      url: `${profile.url}/work/${item.slug}`,
      title: `${item.title} · ${profile.name}`,
      description: item.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.title} · ${profile.name}`,
      description: item.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const study = await loadCaseStudy(slug);
  if (!study) notFound();

  const { item, gallery, next, Content } = study;
  const readingMinutes = await getReadingTimeMinutes("work", slug);

  const workJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    description: item.summary,
    datePublished: item.year,
    author: { "@type": "Person", name: profile.name, url: profile.url },
    url: `${profile.url}/work/${item.slug}`,
    keywords: item.stack.join(", "),
  };

  return (
    <article className="pt-[calc(var(--header-h)+3rem)] sm:pt-[calc(var(--header-h)+4.5rem)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(workJsonLd) }}
      />

      <RevealScope afterRouteTransition>
        {/* Top bar + Title */}
        <header className="container-x">
          <div className="relative pb-5">
            <div data-stagger-in className="grid-layout items-baseline gap-y-4">
              <div className="col-span-2 lg:col-span-3">
                <NavLink
                  href="/#work"
                  className="group inline-flex items-center gap-2 label-mono text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg focus-visible:text-fg"
                >
                  <ArrowLeft className="size-3.5 transition-transform duration-[var(--dur-mark)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:-translate-x-1 motion-safe:fine:group-hover:-translate-x-1" />
                  <span className="link-wipe">Selected Work</span>
                </NavLink>
              </div>

              <p className="col-span-2 text-right label-mono text-muted sm:col-span-6 lg:col-span-3 lg:col-start-10">
                Case Study <span className="ml-1.5 text-accent-ink">({item.index})</span>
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
          </div>

          {item.glance && (
            <dl
              data-reveal-group
              data-stagger-in
              className="mt-10 divide-y divide-line border-y border-line sm:mt-12"
            >
              {(
                [
                  ["Problem", item.glance.problem],
                  ["Role", item.glance.role],
                  ["Outcome", item.glance.outcome],
                ] as const
              ).map(([term, detail]) => (
                <div
                  key={term}
                  data-reveal-item
                  className="grid-layout gap-y-1.5 py-4 sm:items-baseline"
                >
                  <dt className="col-span-full label-mono text-muted lg:col-span-2">{term}</dt>
                  <dd className="col-span-full max-w-[68ch] text-sm text-fg sm:text-base lg:col-span-8 lg:col-start-3">
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        {/* Hero image with shared-element viewTransitionName matching Selected Work */}
        <div className="container-x mt-10 sm:mt-14">
          <div
            style={{ viewTransitionName: `work-${item.slug}` }}
            className="vt-work-cover relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-surface"
          >
            {isPlaceholderMedia(item.cover) ? (
              <MediaPlaceholder
                label={item.cover.label}
                title={item.cover.title}
                todo={item.cover.todo}
              />
            ) : (
              <Image
                src={item.cover}
                alt={item.coverAlt}
                fill
                quality={95}
                priority
                fetchPriority="high"
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 92vw"
                className="object-cover object-top"
              />
            )}
          </div>
        </div>

        {/* Overview meta grid */}
        <div className="container-x mt-10 sm:mt-12">
          <dl
            data-reveal-group
            data-stagger-in
            className="space-y-6 border-y border-line py-7"
          >
            <div data-reveal-item className="grid-layout gap-y-6">
              <div className="col-span-2 sm:col-span-4 lg:col-span-3">
                <dt className="label-mono text-muted">Role</dt>
                <dd className="mt-2 text-sm text-fg">{item.role}</dd>
              </div>

              <div className="col-span-2 sm:col-span-4 lg:col-span-3 lg:col-start-4">
                <dt className="label-mono text-muted">Timeline</dt>
                <dd className="mt-2 text-sm text-fg">{item.timeline}</dd>
              </div>

              <div className="col-span-2 sm:col-span-4 lg:col-span-4 lg:col-start-7">
                <dt className="label-mono text-muted">Team</dt>
                <dd className="mt-2 text-sm text-fg">{item.team}</dd>
              </div>

              <div className="col-span-2 sm:col-span-4 lg:col-span-2 lg:col-start-11 lg:text-right">
                <dt className="label-mono text-muted">Reading</dt>
                <dd className="mt-2 label-mono text-fg">{readingMinutes} min read</dd>
              </div>
            </div>

            <div data-reveal-item className="grid-layout items-baseline gap-y-5 border-t border-line pt-5">
              <div className="col-span-full lg:col-span-9">
                <dt className="label-mono text-muted">Stack</dt>
                <dd className="mt-2 label-mono text-fg">{item.stack.join(" · ")}</dd>
              </div>

              <div className="col-span-full flex flex-wrap items-start gap-x-5 gap-y-2 lg:col-span-3 lg:col-start-10 lg:justify-end">
                <dt className="sr-only">Links</dt>
                {item.live && (
                  <dd>
                    <TrackedAnchor
                      event={{ name: "outbound_click", project: item.slug, kind: "live" }}
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 label-mono text-fg"
                    >
                      <span className="link-wipe">Live</span>
                      <ArrowUpRight className="size-3.5 text-accent-ink transition-transform duration-[var(--dur-mark)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:fine:group-hover:translate-x-0.5 motion-safe:fine:group-hover:-translate-y-0.5" />
                    </TrackedAnchor>
                  </dd>
                )}
                {item.github && (
                  <dd>
                    <TrackedAnchor
                      event={{ name: "outbound_click", project: item.slug, kind: "github" }}
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 label-mono text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg focus-visible:text-fg"
                    >
                      <span className="link-wipe">GitHub</span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-[var(--dur-mark)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:fine:group-hover:translate-x-0.5 motion-safe:fine:group-hover:-translate-y-0.5" />
                    </TrackedAnchor>
                  </dd>
                )}
              </div>
            </div>
          </dl>
        </div>

        {/* MDX Narrative + Sticky Desktop Section Index */}
        <div className="container-x case-study-grid">
          <SectionIndex />
          <div className="min-w-0">
            <Content />
          </div>
        </div>

        {/* Gallery Carousel (5B) + Fullscreen Lightbox */}
        <CaseGallery media={gallery} projectTitle={item.title} />

        {/* Next Project */}
        <NextProject item={next} currentSlug={item.slug} />
      </RevealScope>
    </article>
  );
}
