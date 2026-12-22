import { cn } from "@/lib/utils";

type Props = {
  id: string;
  index: string;
  label: string;
  /** Optional right-aligned mono metadata, e.g. "2021 — 2026". */
  aside?: React.ReactNode;
  title?: React.ReactNode;
  className?: string;
};

/**
 * Section opener: hairline, mono index and label on the grid, then an h2
 * offset to column 3 on desktop. The h2 carries the id the section's
 * aria-labelledby points to.
 */
export function SectionHeader({ id, index, label, aside, title, className }: Props) {
  return (
    <header className={cn("container-x", className)}>
      <div className="grid-layout border-t border-line pt-5">
        <p className="col-span-1 label-mono text-muted lg:col-span-2">({index})</p>
        <p className="col-span-3 label-mono text-fg sm:col-span-4 lg:col-span-4 lg:col-start-3">
          {label}
        </p>
        {aside ? (
          <p className="hidden text-right label-mono text-muted sm:col-span-3 sm:col-start-6 sm:block lg:col-span-3 lg:col-start-10">
            {aside}
          </p>
        ) : null}
      </div>
      {title ? (
        <div className="mt-12 grid-layout sm:mt-16 lg:mt-20">
          <h2
            id={`${id}-title`}
            data-split
            className="col-span-full text-h2 lg:col-span-10 lg:col-start-3"
          >
            {title}
          </h2>
        </div>
      ) : (
        <h2 id={`${id}-title`} className="sr-only">
          {label}
        </h2>
      )}
    </header>
  );
}
