export type Role = {
  index: string;
  company: string;
  companyNote?: string;
  url?: string;
  role: string;
  employment?: "Part-time" | "Contract" | "Concurrent";
  period: string;
  location: string;
  stack: string[];
  bullets: string[];
  defaultOpen?: boolean;
};

export const experience: Role[] = [
  {
    index: "01",
    company: "Enrolla",
    companyNote: "Enrollment Analytics · EdTech",
    url: "https://enrolla.com",
    role: "Software Engineer",
    period: "Apr 2026 — Present",
    location: "Australia · Remote",
    stack: [
      "TypeScript",
      "Next.js",
      "Supabase",
      "BigQuery",
      "Fivetran",
      "dbt",
      "Zustand",
      "Resend",
    ],
    defaultOpen: true,
    bullets: [
      "Consolidated Google Ads and Meta Ads spend, leads and pacing via a scheduled Fivetran → BigQuery → dbt pipeline, replacing manual spreadsheet reconciliation for college marketing teams.",
      "Isolated each college's ad accounts and leads with zero cross-tenant exposure via Supabase and Resend email-code auth, RBAC, Postgres RLS and server-enforced BigQuery filters.",
      "Moved campaign pacing and spend rollups into pre-aggregated dbt marts keyed by tenant, channel and date, keeping dashboard query plans fast and predictable.",
      "Profiled dense Next.js reporting tables and Zustand filter state across multi-month windows, cutting unnecessary re-renders when switching date ranges, channels and targets.",
    ],
  },
  {
    index: "02",
    company: "SnapTrail",
    url: "https://snaptrail.app",
    role: "Mobile Developer",
    employment: "Part-time",
    period: "May 2025 — Jul 2026",
    location: "Philippines · Remote",
    stack: ["React Native", "TypeScript", "Firebase", "Firestore"],
    bullets: [
      "Implemented real-time Firestore sync and CRUD flows in React Native, keeping live feeds consistent across iOS and Android under spotty connectivity.",
      "Designed an in-app group chat feature alongside targeted iOS and Android crash fixes, improving daily engagement and session stability.",
      "Refactored legacy React Native screens into typed TypeScript modules across GitHub PR reviews and CI/CD releases, speeding up runtime rendering and onboarding.",
      "Documented core components and completed technical handover during the scheduled Apr — Jul 2026 wind-down while transitioning full-time to Enrolla.",
    ],
  },
];
