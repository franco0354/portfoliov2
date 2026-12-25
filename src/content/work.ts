import type { StaticImageData } from "next/image";
import analyticsCover from "@/assets/img/analytics.png";
import messengerCover from "@/assets/img/work/messenger-cover.webp";
import pinoyCodeXCover from "@/assets/img/work/pinoy-code-x-cover.webp";
import reboluzyonCover from "@/assets/img/work/reboluzyon-cover.webp";
import todoListCover from "@/assets/img/work/todo-list-cover.webp";
import weatherCover from "@/assets/img/work/weather-cover.webp";
import { githubRepo } from "@/content/links";

export type WorkPlaceholderMedia = {
  kind: "placeholder";
  label: string;
  title: string;
  alt: string;
  caption: string;
  todo: string;
};

export type WorkVideoLoop = {
  /** Public path to WebM loop (e.g. `/work/slug-demo.webm`). */
  webm: string;
  /** Public path to MP4 fallback (e.g. `/work/slug-demo.mp4`). */
  mp4: string;
};

export type WorkImageMedia = {
  kind?: "image";
  src: StaticImageData;
  alt: string;
  caption: string;
  /** Optional silent looping preview; `src` acts as the poster and no-JS fallback. */
  video?: WorkVideoLoop;
};

export type WorkMedia = WorkImageMedia | WorkPlaceholderMedia;
export type WorkCover = StaticImageData | WorkPlaceholderMedia;

export function isPlaceholderMedia(media: WorkCover | WorkMedia): media is WorkPlaceholderMedia {
  return "kind" in media && media.kind === "placeholder";
}

export type WorkGlance = {
  problem: string;
  role: string;
  outcome: string;
};

export type WorkItem = {
  slug: string;
  index: string;
  title: string;
  year: string;
  /** ISO calendar date (YYYY-MM-DD) of the last update to this case study. */
  updated: string;
  role: string;
  team: string;
  timeline: string;
  summary: string;
  /** Optional <= 160-char meta description when visible `summary` is longer. */
  seoDescription?: string;
  /** Drafted concise scannable proof summary for `/work/[slug]` header. */
  glance?: WorkGlance;
  stack: string[];
  /** Extra search terms for the command palette beyond `stack`. */
  keywords?: string[];
  cover: WorkCover;
  coverAlt: string;
  live?: string;
  github?: string;
};

export const workItems: WorkItem[] = [
  {
    slug: "enrolla-analytics",
    index: "01",
    title: "Enrolla Analytics",
    year: "2026",
    updated: "2026-12-23",
    role: "Web Developer",
    team: "Enrolla Engineering (AU · Remote)",
    timeline: "April 2026 — Present",
    summary:
      "Multi-tenant enrollment marketing analytics platform tracking Google and Meta ad spend, leads and campaign pacing on a Fivetran, BigQuery and dbt pipeline.",
    // Drafted from existing work.ts + enrolla-analytics.mdx — owner to review
    glance: {
      problem:
        "Colleges reconciled Google and Meta ad spend, leads and pacing across separate managers and spreadsheets while needing strict tenant data isolation.",
      role: "Built the Fivetran-BigQuery-dbt pipeline, passwordless Supabase + Resend email-code auth, server-enforced tenant scoping and Next.js/Zustand views.",
      outcome:
        "Shipped unified cross-channel reporting with production multi-tenant isolation and modular dbt marts replacing raw-table lookups. Client metrics remain confidential.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "BigQuery",
      "Fivetran",
      "dbt",
      "Zustand",
      "Resend",
    ],
    keywords: ["enrollment", "analytics", "edtech"],
    // TODO(franco): add screenshot — swap `analyticsCover` for an anonymized campaign pacing & spend dashboard (and keep this login screen last in work-gallery.ts)
    cover: analyticsCover,
    coverAlt: "Enrolla Analytics passwordless sign-in screen for college marketing teams",
    live: "https://analytics.enrolla.com/",
  },
  {
    slug: "reboluzyon",
    index: "02",
    title: "ReboluZyon",
    year: "2026",
    updated: "2026-12-25",
    role: "Solo · Game & Web",
    team: "Solo",
    timeline: "2026",
    summary:
      "Third-person zombie survival game built in Unity 6 with Wave Survival and Battle Royale modes, paired with a bilingual (FIL/EN) Next.js web dossier and download portal.",
    seoDescription:
      "Third-person zombie survival game in Unity 6 with Wave Survival and Battle Royale modes, paired with a bilingual (FIL/EN) Next.js dossier and download portal.",
    // Drafted from existing work.ts + reboluzyon.mdx — owner to review
    glance: {
      problem:
        "Players needed to understand a solo Unity 6 survival game's world and modes and download the Windows build without cluttered storefront pages.",
      role: "Solo developer for both Unity 6 C# gameplay managers and the bilingual (FIL/EN) Next.js web dossier and download portal.",
      outcome:
        "Shipped Wave Survival and Battle Royale modes with object-pooled spawning, plus a direct one-click Windows/itch.io download site.",
    },
    stack: ["Unity 6", "C#", "Next.js", "TypeScript", "Tailwind CSS"],
    cover: reboluzyonCover,
    coverAlt: "ReboluZyon web showcase landing screen in English",
    live: "https://reboluzyon.vercel.app/",
  },
  {
    slug: "pinoy-code-x",
    index: "03",
    title: "Pinoy Code X",
    year: "2024",
    updated: "2026-12-23",
    role: "Solo · Full-Stack",
    team: "Solo",
    timeline: "2024",
    summary:
      "Curated developer resource directory organizing UI libraries, code snippets, roadmaps, icon packs, databases and hosting tools behind Supabase OAuth.",
    // Drafted from existing work.ts + pinoy-code-x.mdx — owner to review
    glance: {
      problem:
        "Junior developers and students kept scattered bookmarks for UI libraries, snippets, roadmaps, icon packs, databases and hosting tools.",
      role: "Solo full-stack build covering taxonomy design, Supabase Email/Google/Facebook OAuth, structured resource storage and responsive Next.js UI.",
      outcome:
        "Launched a searchable seven-category developer resource catalog with multi-provider Supabase authentication, deployed live on Vercel.",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    // TODO(franco): add screenshot — replace `pinoyCodeXCover` (currently shows '0' category counts) with a populated directory screenshot showing non-zero counts
    cover: pinoyCodeXCover,
    coverAlt: "Pinoy Code X login and categorized developer resource overview",
    live: "https://pinoycodex.vercel.app/",
  },
  {
    slug: "messenger-app",
    index: "04",
    title: "Messenger App",
    year: "2026",
    updated: "2026-12-25",
    role: "Solo · Full-Stack",
    team: "Solo",
    timeline: "2026",
    summary:
      "Real-time messaging web app with direct and group conversations, Supabase Broadcast typing indicators, presence, voice notes, reactions and signed file attachments.",
    seoDescription:
      "Real-time messaging web app with direct and group chat, Supabase Broadcast typing indicators, presence, voice notes, reactions and signed file attachments.",
    // Drafted from existing work.ts + messenger-app.mdx — owner to review
    glance: {
      problem:
        "Demo chat apps skip membership checks, upload validation, presence and an unauthenticated way for reviewers to inspect the full UI.",
      role: "Solo Next.js 15 and Supabase build covering Realtime messaging, hardened API routes, magic-byte upload checks and standalone /preview mode.",
      outcome:
        "Shipped direct/group chat, Broadcast typing, Presence, signed 1-hour attachments, rate limits and open-source Next.js 15 + Supabase code on Vercel.",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Radix UI", "Zod"],
    cover: messengerCover,
    coverAlt:
      "Messenger App dark two-pane workspace showing conversation list, media and PDF attachments, reactions and voice note player",
    live: "https://messenger-app-i.vercel.app/",
    github: githubRepo("messanger-app"),
  },
  {
    slug: "weather-dashboard",
    index: "05",
    title: "Atmos",
    year: "2026",
    updated: "2026-12-25",
    role: "Solo · Frontend",
    team: "Solo",
    timeline: "2026",
    summary:
      "Swiss-editorial weather instrument delivering 48-hour SVG temperature curves, 10-day forecasts, an 8-cell atmospheric telemetry grid, lifestyle guidance and live RainViewer radar maps.",
    seoDescription:
      "Swiss-editorial weather app with 48-hour SVG temperature curves, 10-day forecasts, 8-cell atmospheric telemetry, lifestyle insights and live RainViewer radar.",
    // Drafted from existing work.ts + weather-dashboard.mdx — owner to review
    glance: {
      problem:
        "Consumer weather apps crowd forecasts behind gradients, ads and repeated API requests whenever users switch units or revisit saved cities.",
      role: "Solo React 19 and Tailwind build covering SVG temperature curves, 8-cell telemetry, Leaflet/RainViewer radar, provider abstraction and Jest tests.",
      outcome:
        "Deployed keyless live telemetry at atweather.vercel.app with zero-refetch unit switching, 10-minute TTL offline caching and tested conversion math.",
    },
    stack: ["React", "Tailwind CSS", "Leaflet", "Open-Meteo", "RainViewer"],
    keywords: ["weather"],
    cover: weatherCover,
    coverAlt:
      "Atmos dark mode showing current station telemetry, saved cities and 24-hour SVG temperature curve",
    live: "https://atweather.vercel.app/",
    github: githubRepo("weather"),
  },
  {
    slug: "todo-list",
    index: "06",
    title: "Folio",
    year: "2026",
    updated: "2026-12-25",
    role: "Solo · Frontend",
    team: "Solo",
    timeline: "2026",
    summary:
      "Local-first, keyboard-driven daily task manager with natural-language date parsing, inline #list tagging, subtasks, 50-step undo/redo history and JSON backup.",
    // Drafted from existing work.ts + todo-list.mdx — owner to review
    glance: {
      problem:
        "Task apps lock basic capture behind account walls, slow cloud sync round-trips and multi-click date pickers.",
      role: "Solo React 19, TypeScript and Vite 6 build covering pure reducer state, custom date/#list parsing, keyboard shortcuts and Vitest tests.",
      outcome:
        "Shipped a local-first daily workspace with 50-step undo/redo, JSON backup, warm paper-and-ink themes and Vitest/Testing Library coverage on Vercel.",
    },
    stack: ["React", "TypeScript", "Vite", "Vitest"],
    keywords: ["todo", "tasks"],
    cover: todoListCover,
    coverAlt:
      "Folio dark paper-and-ink workspace with Today view, custom lists sidebar and an inline expanded task card with subtasks",
    live: "https://folio-todo-app.vercel.app/",
    github: githubRepo("Folio"),
  },
];

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return workItems.find((item) => item.slug === slug);
}

export function getNextWork(slug: string): WorkItem {
  const index = workItems.findIndex((item) => item.slug === slug);
  return workItems[(index + 1) % workItems.length];
}
