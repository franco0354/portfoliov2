import { cn } from "@/lib/utils";

type Props = {
  id: string;
  index: string;
  label: string;
  /** Optional right-aligned mono metadata, e.g. "2021 — 2026". */
  aside?: React.ReactNode;
  title?: React.ReactNode;
  /** Optional right-aligned control beside the title (e.g. Work view toggle). */
  action?: React.ReactNode;
  className?: string;
};

/**
 * Section opener: choreographed hairline draw-in -> mono index/label/aside
 * fade-up -> split-line h2 -> optional action control (0.06s stagger via
 * `useReveal`). Progressive enhancement: all parts start visible without JS.
 */
export function SectionHeader({ id, index, label, aside, title, action, className }: Props) {
  return (
    <header data-section-header className={cn("container-x", className)}>
      <div className="relative pt-5">
        <div
          aria-hidden
          data-header-line
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-line"
        />
        <div className="grid-layout">
          <p data-header-meta className="col-span-1 label-mono text-muted lg:col-span-2">
            ({index})
          </p>
          <p
            data-header-meta
            className="col-span-3 label-mono text-fg sm:col-span-4 lg:col-span-4 lg:col-start-3"
          >
            {label}
          </p>
          {aside ? (
            <p
              data-header-meta
              className="hidden text-right label-mono text-muted sm:col-span-3 sm:col-start-6 sm:block lg:col-span-3 lg:col-start-10"
            >
              {aside}
            </p>
          ) : null}
        </div>
      </div>
      {title ? (
        <div className={cn("mt-12 grid-layout sm:mt-16 lg:mt-20", action && "items-end gap-y-6")}>
          <h2
            id={`${id}-title`}
            data-split
            className={cn(
              "col-span-full text-h2 lg:col-start-3",
              action ? "lg:col-span-7" : "lg:col-span-10",
            )}
          >
            {title}
          </h2>
          {action ? (
            <div
              data-header-action
              className="col-span-full lg:col-span-3 lg:col-start-10 lg:justify-self-end"
            >
              {action}
            </div>
          ) : null}
        </div>
      ) : (
        <h2 id={`${id}-title`} className="sr-only">
          {label}
        </h2>
      )}
    </header>
  );
}
