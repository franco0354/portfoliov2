import Image from "next/image";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { FlipButton } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import { AnimatedArrowIcon } from "@/components/ui/motion/animate-icon";
import { TextCascade } from "@/components/ui/motion/text-animation";
import { NavLink } from "@/components/ui/nav-link";
import { isPlaceholderMedia, type WorkItem } from "@/content/work";

export function NextProject({ item, currentSlug }: { item: WorkItem; currentSlug?: string }) {
  const enableVt = item.slug !== currentSlug;

  return (
    <section aria-label="Next project" className="container-x pt-20 sm:pt-28 lg:pt-32">
      <div data-section-header className="relative pt-10 sm:pt-14">
        <div
          aria-hidden
          data-header-line
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-line"
        />
        <NavLink
          href={`/work/${item.slug}`}
          data-cursor="View →"
          data-reveal
          className="group grid-layout items-center gap-y-8 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
        >
          <div className="col-span-full space-y-4 lg:col-span-7">
            <p className="label-mono text-muted">
              Next project <span className="ml-2 text-accent-ink">({item.index})</span>
            </p>
            <div className="flex items-baseline gap-5">
              <h2 className="font-display text-h2 font-medium text-fg transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-2 motion-safe:fine:group-hover:translate-x-2">
                <TextCascade text={item.title} animateOnHover />
              </h2>
              <AnimatedArrowIcon
                direction="right"
                className="shrink-0 text-muted transition-[transform,color] duration-[var(--dur-row)] ease-[var(--ease-out-expo)] group-focus-visible:text-accent-ink motion-safe:group-focus-visible:translate-x-2 fine:group-hover:text-accent-ink motion-safe:fine:group-hover:translate-x-2 [&_svg]:size-7 sm:[&_svg]:size-10"
              />
            </div>
            <p className="label-mono text-muted">
              {item.role} · {item.year} · {item.stack.slice(0, 3).join(" · ")}
            </p>
            <div className="pt-1">
              <FlipButton
                asChild
                variant="outline"
                size="sm"
                front={
                  <span className="inline-flex items-center gap-2">
                    <span>Read case study</span>
                    <ArrowRight className="size-3.5 text-accent-ink" />
                  </span>
                }
                back={
                  <span className="inline-flex items-center gap-2 text-fg">
                    <span>Open case study</span>
                    <ArrowRight className="size-3.5 text-accent-ink" />
                  </span>
                }
              />
            </div>
          </div>

          <div className="col-span-full overflow-hidden rounded-md border border-line bg-surface lg:col-span-4 lg:col-start-9">
            <div
              style={enableVt ? { viewTransitionName: `work-${item.slug}` } : undefined}
              className={
                enableVt
                  ? "vt-work-cover relative aspect-[16/10] w-full overflow-hidden"
                  : "relative aspect-[16/10] w-full overflow-hidden"
              }
            >
              {isPlaceholderMedia(item.cover) ? (
                <MediaPlaceholder
                  label={item.cover.label}
                  title={item.cover.title}
                  todo={item.cover.todo}
                  compact
                />
              ) : (
                <Image
                  src={item.cover}
                  alt={item.coverAlt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-[var(--dur-hairline)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:scale-[1.03] motion-safe:fine:group-hover:scale-[1.03]"
                />
              )}
            </div>
          </div>
        </NavLink>
      </div>
    </section>
  );
}
