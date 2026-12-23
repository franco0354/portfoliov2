import Image from "next/image";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { ArrowRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { isPlaceholderMedia, type WorkItem } from "@/content/work";

export function NextProject({ item }: { item: WorkItem }) {
  return (
    <section aria-label="Next project" className="container-x pt-20 sm:pt-28 lg:pt-32">
      <div className="border-t border-line pt-10 sm:pt-14">
        <NavLink
          href={`/work/${item.slug}`}
          data-cursor="View →"
          className="group grid-layout items-center gap-y-8"
        >
          <div className="col-span-full space-y-4 lg:col-span-7">
            <p className="label-mono text-muted">
              Next project <span className="ml-2 text-accent-ink">({item.index})</span>
            </p>
            <div className="flex items-baseline gap-5">
              <h2 className="font-display text-h2 font-medium text-fg transition-transform duration-500 ease-out group-hover:translate-x-2">
                {item.title}
              </h2>
              <ArrowRight className="size-7 shrink-0 text-muted transition-[transform,color] duration-500 ease-out group-hover:translate-x-2 group-hover:text-accent-ink sm:size-10" />
            </div>
            <p className="label-mono text-muted">
              {item.role} · {item.year} · {item.stack.slice(0, 3).join(" · ")}
            </p>
          </div>

          <div className="col-span-full overflow-hidden rounded-md border border-line bg-surface lg:col-span-4 lg:col-start-9">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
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
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              )}
            </div>
          </div>
        </NavLink>
      </div>
    </section>
  );
}
