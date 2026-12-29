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
    updated: "2026-12-26",
    role: "Software Engineer",
    team: "Enrolla Engineering (AU · Remote)",
    timeline: "Apr 2026 — Present",
    summary:
      "Multi-tenant enrollment marketing platform unifying Google Ads and Meta Ads spend, lead volume and campaign pacing for Australian colleges.",
    seoDescription:
      "How Enrolla Analytics isolates college ad spend and lead pacing in Next.js, Supabase and BigQuery with scheduled dbt marts and passwordless auth.",
    glance: {
      problem:
        "Colleges reconciled Google and Meta ad spend, leads and pacing across separate ad managers and spreadsheets without tenant boundaries.",
      role: "Engineered the ad ingestion models, passwordless Supabase and Resend email-code sign-in, server-enforced tenant filters and Next.js reporting views.",
      outcome:
        "Replaced raw-table queries with tenant-scoped dbt marts powering unified cross-channel pacing views. Client metrics remain confidential.",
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
    coverAlt:
      "Enrolla Analytics passwordless email-code sign-in screen scoped to college marketing teams",
    live: "https://analytics.enrolla.com/",
  },
  {
    slug: "messenger-app",
    index: "02",
    title: "Messenger App",
    year: "2026",
    updated: "2026-12-29",
    role: "Full-Stack",
    team: "Solo",
    timeline: "2026",
    summary:
      "Real-time web messaging workspace with direct and group threads, Broadcast typing indicators, Presence status, voice notes, reactions and signed attachments.",
    seoDescription:
      "Open-source Next.js 15 and Supabase chat workspace featuring Postgres RLS, Broadcast typing, Presence, magic-byte file checks and a /preview mode.",
    glance: {
      problem:
        "Most demo chat apps skip conversation membership guards, upload inspection, online presence and an unauthenticated preview for reviewers.",
      role: "Designed the Next.js 15 interface, hardened Route Handlers with Zod v4, magic-byte upload checks and the standalone /preview shell.",
      outcome:
        "Delivered direct and group messaging, Broadcast typing, Presence, 1-hour signed attachments and rate-limited open-source code on Vercel.",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Radix UI", "Zod"],
    cover: messengerCover,
    coverAlt:
      "Messenger App dark two-pane workspace showing conversation list, media and PDF attachments, reactions and voice note player",
    live: "https://messenger-app-i.vercel.app/",
    github: githubRepo("messanger-app"),
  },
  {
    slug: "pinoy-code-x",
    index: "03",
    title: "Pinoy Code X",
    year: "2024",
    updated: "2026-12-23",
    role: "Full-Stack",
    team: "Solo",
    timeline: "2024",
    summary:
      "Searchable developer directory organizing UI libraries, code snippets, roadmaps, icon packs, databases and hosting tools behind Supabase OAuth.",
    seoDescription:
      "Seven-category developer resource catalog built with Next.js, TypeScript and Supabase OAuth for Email, Google and Facebook authentication.",
    glance: {
      problem:
        "Students and junior developers kept scattered browser bookmarks across UI kits, snippets, icons, databases and hosting tools.",
      role: "Architected the seven-category taxonomy, Email, Google and Facebook OAuth flows in Supabase and the responsive Next.js catalog.",
      outcome:
        "Launched a categorized developer hub with multi-provider Supabase authentication, deployed live on Vercel.",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    // TODO(franco): add screenshot — replace `pinoyCodeXCover` (currently shows '0' category counts) with a populated directory screenshot showing non-zero counts
    cover: pinoyCodeXCover,
    coverAlt: "Pinoy Code X login and categorized developer resource overview",
    live: "https://pinoycodex.vercel.app/",
  },
  {
    slug: "reboluzyon",
    index: "04",
    title: "ReboluZyon",
    year: "2026",
    updated: "2026-12-29",
    role: "Game & Web",
    team: "Solo",
    timeline: "2026",
    summary:
      "Third-person zombie survival game in Unity 6 with Wave Survival and Battle Royale modes, paired with a bilingual (FIL/EN) Next.js dossier and download portal.",
    seoDescription:
      "Unity 6 C# zombie survival game set in 2036 Manila with Wave Survival, Battle Royale and a bilingual (FIL/EN) Next.js web dossier and Windows build.",
    glance: {
      problem:
        "Players needed a clear guide to the game's world and modes plus a direct Windows download without cluttered storefront pages.",
      role: "Programmed the Unity 6 C# combat, spawning and AI managers alongside the bilingual (FIL/EN) Next.js web dossier and download portal.",
      outcome:
        "Released Wave Survival and Battle Royale with object-pooled enemy waves and one-click Windows and itch.io distribution.",
    },
    stack: ["Unity 6", "C#", "Next.js", "TypeScript", "Tailwind CSS"],
    cover: reboluzyonCover,
    coverAlt: "ReboluZyon web showcase landing screen in English",
    live: "https://reboluzyon.vercel.app/",
    github: githubRepo("reboluzyon"),
  },
  {
    slug: "weather-dashboard",
    index: "05",
    title: "Atmos",
    year: "2026",
    updated: "2026-12-25",
    role: "Frontend",
    team: "Solo",
    timeline: "2026",
    summary:
      "Swiss-editorial weather instrument with 48-hour SVG temperature curves, 10-day forecasts, an 8-cell telemetry grid, lifestyle guidance and live RainViewer radar maps.",
    seoDescription:
      "Keyless React weather dashboard powered by Open-Meteo and RainViewer radar, with instant unit switching, 10-minute offline caching and Jest tests.",
    glance: {
      problem:
        "Consumer weather apps bury forecasts behind gradients, ads and repeated API calls whenever users toggle units or revisit saved cities.",
      role: "Implemented the React 19 telemetry UI, SVG curves, Leaflet and RainViewer radar, swappable weather provider layer and Jest unit tests.",
      outcome:
        "Deployed keyless forecasting at atweather.vercel.app with zero-refetch unit switching, 10-minute TTL offline caching and tested conversion math.",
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
    role: "Frontend",
    team: "Solo",
    timeline: "2026",
    summary:
      "Local-first, keyboard-driven task manager with plain-English date parsing, inline #list tags, subtasks, 50-step undo/redo history and JSON backup.",
    seoDescription:
      "Zero-account React and TypeScript daily workspace with custom date and #list parsing, keyboard shortcuts, 50-step undo/redo and Vitest coverage.",
    glance: {
      problem:
        "Task apps gate basic capture behind account walls, slow cloud sync round-trips and multi-click date pickers.",
      role: "Wrote the React 19 and TypeScript reducer state, zero-dependency date and #list parser, keyboard shortcuts and Vitest test suite.",
      outcome:
        "Published a browser-stored daily workspace with 50-step undo/redo, JSON export/import and warm paper-and-ink themes on Vercel.",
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
