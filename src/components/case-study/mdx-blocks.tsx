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

/**
 * Swiss technical diagram of Messenger App's client, Route Handler, and
 * Supabase architecture. Uses only flows documented in messenger-app.mdx.
 */
export function MessengerRealtimeDiagram({ className }: { className?: string }) {
  const tiers = [
    {
      index: "01",
      label: "Client",
      name: "Next.js 15 Workspace",
      items: [
        "Two-pane React 19 UI (Radix UI, Tailwind CSS v4)",
        "Direct & group threads (up to 50 members)",
        "Standalone /preview simulated shell",
      ],
    },
    {
      index: "02",
      label: "Server",
      name: "Route Handlers (/api/*)",
      items: [
        "Zod v4 validation & per-user rate limits",
        "requireAuth() & requireParticipant() guards",
        "MIME allowlist + magic-byte checks (5 files, 25 MB)",
      ],
    },
    {
      index: "03",
      label: "Data & Realtime",
      name: "Supabase",
      items: [
        "Postgres + RLS & Postgres Changes (messages, reactions, receipts)",
        "Realtime Broadcast (typing) & Presence (reconnect resync)",
        "Private Storage with 1-hour signed URLs",
      ],
    },
  ];

  return (
    <figure className={cn("my-8 rounded-md border border-line bg-surface p-5 sm:p-7", className)}>
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-3">
        <span className="label-mono text-fg">System Architecture</span>
        <span className="label-mono text-muted">Client ↔ API ↔ Supabase</span>
      </div>

      <p className="sr-only">
        Bidirectional architecture diagram connecting the Next.js 15 two-pane client, Next.js Route
        Handlers under /api/*, and Supabase. Requests pass through Zod v4 validation, per-user rate
        limits, requireAuth and requireParticipant guards, and MIME plus magic-byte inspection
        before accessing Postgres with Row Level Security, Postgres Changes, Realtime Broadcast
        typing indicators, Presence status, and private Storage with 1-hour signed URLs.
      </p>

      <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-4">
        {tiers.map((tier, idx) => (
          <li
            key={tier.index}
            className="relative flex flex-col justify-between rounded-sm border border-line-strong bg-bg p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="label-mono text-accent-ink">{tier.index}</span>
                <span className="label-mono text-[0.625rem] text-muted">{tier.label}</span>
              </div>
              <p className="mt-4 font-display text-sm font-medium text-fg">{tier.name}</p>
              <ul className="mt-3 space-y-2 border-t border-line pt-3 text-xs leading-relaxed break-words text-muted">
                {tier.items.map((detail) => (
                  <li key={detail} className="flex gap-2">
                    <span aria-hidden className="mt-[0.55em] size-1 shrink-0 bg-line-strong" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {idx < tiers.length - 1 && (
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden w-3 -translate-y-1/2 bg-surface text-center label-mono text-muted md:block"
              >
                ↔
              </span>
            )}
          </li>
        ))}
      </ol>

      <figcaption className="mt-5 label-mono text-muted">
        Fig. 01 — Bidirectional messaging flow pairing authenticated Route Handlers and magic-byte
        upload checks with Postgres RLS, Realtime Broadcast, Presence and 1-hour signed Storage
        URLs.
      </figcaption>
    </figure>
  );
}

/**
 * Swiss technical diagram pairing ReboluZyon's Unity 6 runtime managers with
 * its bilingual Next.js web dossier and download portal. Uses only systems
 * documented in reboluzyon.mdx.
 */
export function ReboluzyonSystemsDiagram({ className }: { className?: string }) {
  const unityManagers = [
    {
      index: "01",
      name: "Player & Camera",
      note: "PlayerController + ThirdPersonCamera",
    },
    {
      index: "02",
      name: "Wave & Spawn Pool",
      note: "ZombieSpawner + RoundManager (20 spawn points)",
    },
    {
      index: "03",
      name: "Battle Royale AI",
      note: "RivalSurvivorSpawner + BattleRoyaleHUD",
    },
    {
      index: "04",
      name: "Loot & Ambush",
      note: "House loot spawners + 67 trigger zones",
    },
    {
      index: "05",
      name: "Tactical HUD",
      note: "Overhead MinimapCamera",
    },
  ];

  const portalBlocks = [
    { index: "01", name: "FIL / EN Switch", note: "Bilingual copy" },
    { index: "02", name: "Proyekto Bigas", note: "Lore dossier" },
    { index: "03", name: "Mode Breakdowns", note: "Survival & Royale" },
    { index: "04", name: "Direct Download", note: "Windows / itch.io" },
  ];

  return (
    <figure className={cn("my-8 rounded-md border border-line bg-surface p-5 sm:p-7", className)}>
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-3">
        <span className="label-mono text-fg">System Architecture</span>
        <span className="label-mono text-muted">Unity 6 Runtime + Web Portal</span>
      </div>

      <p className="sr-only">
        Two-lane architecture diagram for ReboluZyon. Lane one lists the Unity 6 C# runtime
        managers: PlayerController and ThirdPersonCamera, pooled ZombieSpawner and RoundManager
        across 20 spawn points, RivalSurvivorSpawner and BattleRoyaleHUD, dynamic house loot
        spawners with 67 ambush trigger zones, and the overhead MinimapCamera HUD. Lane two lists
        the bilingual Next.js companion portal at reboluzyon.vercel.app providing FIL and EN
        switching, the Proyekto Bigas lore dossier, game mode breakdowns, and direct Windows or
        itch.io downloads.
      </p>

      <div className="space-y-5">
        <div>
          <p className="mb-3 label-mono text-accent-ink">Lane A · Unity 6 &amp; C# Runtime</p>
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
            {unityManagers.map((manager) => (
              <li
                key={manager.index}
                className="flex flex-col justify-between rounded-sm border border-line-strong bg-bg p-3.5"
              >
                <span className="label-mono text-[0.625rem] text-muted">{manager.index}</span>
                <div className="mt-3">
                  <p className="font-display text-sm font-medium text-fg">{manager.name}</p>
                  <p className="mt-1 text-xs leading-relaxed break-words text-muted">
                    {manager.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-center gap-3 label-mono text-[0.625rem] text-muted">
          <span aria-hidden className="h-px flex-1 bg-line" />
          <span>Documents modes &amp; distributes Windows build ↓</span>
          <span aria-hidden className="h-px flex-1 bg-line" />
        </div>

        <div>
          <p className="mb-3 label-mono text-accent-ink">
            Lane B · Next.js &amp; TypeScript Web Portal
          </p>
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {portalBlocks.map((block) => (
              <li
                key={block.index}
                className="flex flex-col justify-between rounded-sm border border-line-strong bg-bg p-3.5"
              >
                <span className="label-mono text-[0.625rem] text-muted">{block.index}</span>
                <div className="mt-3">
                  <p className="font-display text-sm font-medium text-fg">{block.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{block.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <figcaption className="mt-5 label-mono text-muted">
        Fig. 01 — Modular Unity 6 C# gameplay managers paired with the bilingual (FIL/EN) Next.js
        dossier and direct Windows/itch.io download portal.
      </figcaption>
    </figure>
  );
}
