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

export type WorkImageMedia = {
  kind?: "image";
  src: StaticImageData;
  alt: string;
  caption: string;
};

export type WorkMedia = WorkImageMedia | WorkPlaceholderMedia;
export type WorkCover = StaticImageData | WorkPlaceholderMedia;

export function isPlaceholderMedia(media: WorkCover | WorkMedia): media is WorkPlaceholderMedia {
  return "kind" in media && media.kind === "placeholder";
}

export type WorkItem = {
  slug: string;
  index: string;
  title: string;
  year: string;
  role: string;
  team: string;
  timeline: string;
  summary: string;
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
    role: "Web Developer",
    team: "Enrolla Engineering (AU · Remote)",
    timeline: "April 2026 — Present",
    summary:
      "Multi-tenant enrollment marketing analytics platform tracking Google and Meta ad spend, leads and campaign pacing on a Fivetran, BigQuery and dbt pipeline.",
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
    // TODO(franco): confirm handle — uses akatsuki0354 instead of canonical franco0354
    // TODO(franco): confirm it is OK to publish a public link to the Enrolla Analytics employer repository (or remove `github`)
    github: "https://github.com/akatsuki0354/analytics-dashboard",
  },
  {
    slug: "reboluzyon",
    index: "02",
    title: "ReboluZyon",
    year: "2026",
    role: "Solo · Game & Web",
    team: "Solo",
    timeline: "2026",
    summary:
      "Third-person zombie survival game built in Unity 6 with Wave Survival and Battle Royale modes, paired with a bilingual (FIL/EN) Next.js web dossier and download portal.",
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
    role: "Solo · Full-Stack",
    team: "Solo",
    timeline: "2024",
    summary:
      "Curated developer resource directory organizing UI libraries, code snippets, roadmaps, icon packs, databases and hosting tools behind Supabase OAuth.",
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
    role: "Solo · Full-Stack",
    team: "Solo",
    timeline: "2026",
    summary:
      "Real-time messaging web app with direct and group conversations, Supabase Broadcast typing indicators, presence, voice notes, reactions and signed file attachments.",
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
    title: "Weather Dashboard",
    year: "2026",
    role: "Solo · Frontend",
    team: "Solo",
    timeline: "2026",
    summary:
      "Swiss-editorial weather instrument (Atmos) delivering 48-hour SVG temperature curves, 10-day forecasts, an 8-cell atmospheric telemetry grid, lifestyle guidance and live RainViewer radar maps.",
    stack: ["React", "Tailwind CSS", "Leaflet", "Open-Meteo", "RainViewer"],
    cover: weatherCover,
    coverAlt:
      "Atmos Weather Dashboard dark mode showing current station telemetry, saved cities and 24-hour SVG temperature curve",
    live: "https://atweather.vercel.app/",
    github: githubRepo("weather"),
  },
  {
    slug: "todo-list",
    index: "06",
    title: "Todo List",
    year: "2026",
    role: "Solo · Frontend",
    team: "Solo",
    timeline: "2026",
    summary:
      "Local-first, keyboard-driven daily task manager (Folio) with natural-language date parsing, inline #list tagging, subtasks, 50-step undo/redo history and JSON backup.",
    stack: ["React", "TypeScript", "Vite", "Vitest"],
    cover: todoListCover,
    coverAlt:
      "Folio Todo List dark paper-and-ink workspace with Today view, custom lists sidebar and an inline expanded task card with subtasks",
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
