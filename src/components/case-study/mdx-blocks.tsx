import { cn } from "@/lib/utils";

/**
 * Reusable editorial blocks authored inside case study MDX files.
 * Mapped directly onto the 12-column Swiss grid so every narrative section
 * shares exact vertical alignments with the page hero and metadata table.
 */

export function CaseSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={`section-${index}`}
      data-case-section=""
      data-case-index={index}
      data-case-title={title}
      className="pt-16 sm:pt-20 lg:pt-24"
    >
      <div data-section-header className="relative pt-8 sm:pt-10">
        <div
          aria-hidden
          data-header-line
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-line"
        />
        <div className="grid grid-cols-1 gap-x-gutter gap-y-8 xl:grid-cols-12">
          <div className="xl:col-span-3">
            <p data-header-meta className="label-mono text-accent-ink">
              ({index})
            </p>
            <h2 data-split className="mt-3 font-display text-h3 font-medium text-fg">
              {title}
            </h2>
          </div>

          <div data-reveal className="min-w-0 space-y-6 xl:col-span-9 xl:col-start-4">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DecisionList({ children }: { children: React.ReactNode }) {
  return (
    <div data-reveal-group className="divide-y divide-line border-y border-line">
      {children}
    </div>
  );
}

export function Decision({
  title,
  tradeoff,
  children,
}: {
  title: string;
  tradeoff: string;
  children: React.ReactNode;
}) {
  return (
    <div data-reveal-item className="py-6 first:pt-5 last:pb-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-lead font-medium text-fg">{title}</h3>
        <span className="label-mono text-muted">{tradeoff}</span>
      </div>
      <div className="mt-3 max-w-[65ch] space-y-3 text-sm text-muted sm:text-base">{children}</div>
    </div>
  );
}

export function OutcomeList({ items }: { items: { label: string; detail: string }[] }) {
  return (
    <ol data-reveal-group className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <li
          key={item.label}
          data-reveal-item
          className="grid grid-cols-1 gap-x-6 gap-y-2 py-5 sm:grid-cols-12 sm:items-baseline"
        >
          <span className="label-mono text-accent-ink sm:col-span-1">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="font-display text-base font-medium text-fg sm:col-span-4">
            {item.label}
          </span>
          <span className="text-sm text-muted sm:col-span-7">{item.detail}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Clean Swiss technical diagram of Enrolla's production data & tenant pipeline.
 * Uses semantic CSS tokens so contrast holds in both dark and light themes.
 */
export function EnrollaPipelineDiagram({ className }: { className?: string }) {
  const stages = [
    {
      index: "01",
      label: "Sources",
      name: "Google & Meta Ads",
      note: "Campaign spend, leads, pacing",
    },
    {
      index: "02",
      label: "Ingest",
      name: "Fivetran",
      note: "Scheduled incremental syncs",
    },
    {
      index: "03",
      label: "Warehouse",
      name: "BigQuery + dbt",
      note: "Raw → staging → marts",
    },
    {
      index: "04",
      label: "Isolation",
      name: "Supabase + Next.js",
      note: "Email-code auth & tenant scoping",
    },
    {
      index: "05",
      label: "Interface",
      name: "Client Dashboards",
      note: "Zustand state & pacing views",
    },
  ];

  return (
    <figure className={cn("my-8 rounded-md border border-line bg-surface p-5 sm:p-7", className)}>
      <div className="mb-6 flex items-center justify-between border-b border-line pb-3">
        <span className="label-mono text-fg">System Architecture</span>
        <span className="label-mono text-muted">Warehouse → Tenant UI</span>
      </div>

      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-3">
        {stages.map((s, idx) => (
          <li
            key={s.index}
            className="relative flex flex-col justify-between rounded-sm border border-line-strong bg-bg p-3.5"
          >
            <div className="flex items-center justify-between">
              <span className="label-mono text-accent-ink">{s.index}</span>
              <span className="label-mono text-[0.625rem] text-muted">{s.label}</span>
            </div>
            <div className="mt-4">
              <p className="font-display text-sm font-medium text-fg">{s.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{s.note}</p>
            </div>
            {idx < stages.length - 1 && (
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 -right-2.5 z-10 hidden -translate-y-1/2 bg-surface px-0.5 label-mono text-muted sm:block"
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>

      <figcaption className="mt-5 label-mono text-muted">
        Fig. 01 — End-to-end enrollment reporting flow with tenant isolation enforced before data
        reaches client state.
      </figcaption>
    </figure>
  );
}
