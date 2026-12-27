import type { Metadata } from "next";
import { ArrowRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { workItems } from "@/content/work";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const routes = [
  { index: "01", label: "Home", href: "/", note: "Overview" },
  ...workItems.map((item, i) => ({
    index: String(i + 2).padStart(2, "0"),
    label: item.title,
    href: `/work/${item.slug}`,
    note: `Case study · ${item.year}`,
  })),
];

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="container-x pt-[calc(var(--header-h)+4rem)] pb-12 sm:pt-[calc(var(--header-h)+6rem)]"
    >
      <div className="grid-layout border-t border-line pt-5">
        <p className="col-span-1 label-mono text-accent-ink lg:col-span-2">(404)</p>
        <p className="col-span-3 label-mono text-muted lg:col-span-4 lg:col-start-3">
          Route not indexed
        </p>
      </div>

      <div className="mt-12 grid-layout sm:mt-16">
        <div className="col-span-full space-y-6 lg:col-span-9 lg:col-start-3">
          <h1 id="not-found-title" className="text-h2 text-fg">
            This route isn’t in the index.
          </h1>
          <p className="max-w-[54ch] text-lead text-muted">
            Pick a page below, or press <span className="font-mono text-fg">⌘K</span> /{" "}
            <span className="font-mono text-fg">Ctrl K</span> to jump anywhere.
          </p>

          <ul className="mt-10 border-t border-line">
            {routes.map((r) => (
              <li key={r.href} className="border-b border-line">
                <NavLink
                  href={r.href}
                  className="group flex items-baseline justify-between gap-4 py-5 transition-colors hover:bg-surface/40"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="label-mono text-muted transition-colors group-hover:text-accent-ink">
                      {r.index}
                    </span>
                    <span className="font-display text-lead font-medium text-fg transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                      {r.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hidden label-mono text-muted sm:inline">{r.note}</span>
                    <ArrowRight className="size-4 text-muted transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-accent-ink" />
                  </div>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
