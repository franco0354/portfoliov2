import type { StaticImageData } from "next/image";
import analyticsCover from "@/assets/img/analytics.png";
import messengerCover from "@/assets/img/messenger.png";
import pinoyCodeXCover from "@/assets/img/work/pinoy-code-x-cover.webp";
import reboluzyonCover from "@/assets/img/work/reboluzyon-cover.webp";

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
  cover: StaticImageData;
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
    cover: analyticsCover,
    coverAlt: "Enrolla Analytics passwordless sign-in screen for college marketing teams",
    live: "https://analytics.enrolla.com/",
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
    cover: pinoyCodeXCover,
    coverAlt: "Pinoy Code X login and categorized developer resource overview",
    live: "https://pinoycodex.vercel.app/",
  },
  {
    slug: "messenger-app",
    index: "04",
    title: "Messenger App",
    year: "2024",
    role: "Solo · Full-Stack",
    team: "Solo",
    timeline: "2024",
    summary:
      "Real-time chat application with Email, Google and Facebook sign-in, live Firestore synchronization and a responsive split-panel layout.",
    stack: ["Next.js", "Firebase", "Firestore", "Tailwind CSS"],
    cover: messengerCover,
    coverAlt: "Messenger App split-screen authentication interface",
    github: "https://github.com/akatsuki0354/practice_app_messenger",
  },
];

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return workItems.find((item) => item.slug === slug);
}

export function getNextWork(slug: string): WorkItem {
  const index = workItems.findIndex((item) => item.slug === slug);
  return workItems[(index + 1) % workItems.length];
}
