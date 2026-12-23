import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CaseGallery } from "@/components/case-study/gallery";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { NextProject } from "@/components/case-study/next-project";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { RevealScope } from "@/components/ui/reveal-scope";
import { profile } from "@/content/profile";
import { getWorkBySlug, isPlaceholderMedia } from "@/content/work";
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

      <RevealScope>
        {/* Top bar + Title */}
        <header className="container-x">
          <div className="grid-layout items-baseline gap-y-4 border-b border-line pb-5">
            <div className="col-span-2 lg:col-span-3">
              <NavLink
                href="/#work"
                className="group inline-flex items-center gap-2 label-mono text-muted transition-colors hover:text-fg"
              >
                <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                <span className="link-wipe">Selected Work</span>
              </NavLink>
            </div>

            <p className="col-span-2 text-right label-mono text-muted sm:col-span-6 lg:col-span-3 lg:col-start-10">
              Case Study <span className="ml-1.5 text-accent-ink">({item.index})</span>
            </p>
          </div>

          <div className="mt-10 grid-layout gap-y-6 sm:mt-14">
            <h1 className="col-span-full text-h2 lg:col-span-9">{item.title}</h1>
            <p className="col-span-full max-w-[58ch] text-lead text-muted lg:col-span-8">
              {item.summary}
            </p>
          </div>
        </header>

        {/* Hero image with shared-element viewTransitionName matching Selected Work */}
        <div className="container-x mt-10 sm:mt-14">
          <div
            style={{ viewTransitionName: `work-${item.slug}` }}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-surface lg:aspect-[16/9]"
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
          <dl className="grid-layout gap-y-8 border-y border-line py-7">
            <div className="col-span-2 sm:col-span-4 lg:col-span-2">
              <dt className="label-mono text-muted">Role</dt>
              <dd className="mt-2 text-sm text-fg">{item.role}</dd>
            </div>

            <div className="col-span-2 sm:col-span-4 lg:col-span-2 lg:col-start-3">
              <dt className="label-mono text-muted">Timeline</dt>
              <dd className="mt-2 text-sm text-fg">{item.timeline}</dd>
            </div>

            <div className="col-span-2 sm:col-span-4 lg:col-span-3 lg:col-start-5">
              <dt className="label-mono text-muted">Team</dt>
              <dd className="mt-2 text-sm text-fg">{item.team}</dd>
            </div>

            <div className="col-span-2 sm:col-span-4 lg:col-span-3 lg:col-start-8">
              <dt className="label-mono text-muted">Stack</dt>
              <dd className="mt-2 label-mono text-fg">{item.stack.join(" · ")}</dd>
            </div>

            <div className="col-span-full flex flex-wrap items-start gap-x-5 gap-y-2 lg:col-span-2 lg:col-start-11 lg:justify-end">
              <dt className="sr-only">Links</dt>
              {item.live && (
                <dd>
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 label-mono text-fg"
                  >
                    <span className="link-wipe">Live</span>
                    <ArrowUpRight className="size-3.5 text-accent-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </dd>
              )}
              {item.github && (
                <dd>
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 label-mono text-muted transition-colors hover:text-fg"
                  >
                    <span className="link-wipe">GitHub</span>
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </dd>
              )}
            </div>
          </dl>
        </div>

        {/* MDX Narrative */}
        <Content />

        {/* Gallery Carousel (5B) + Fullscreen Lightbox */}
        <CaseGallery media={gallery} projectTitle={item.title} />

        {/* Next Project */}
        <NextProject item={next} />
      </RevealScope>
    </article>
  );
}
