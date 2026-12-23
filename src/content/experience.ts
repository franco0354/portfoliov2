export type Role = {
  index: string;
  company: string;
  companyNote?: string;
  url?: string;
  role: string;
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
    companyNote: "Enrollment analytics · EdTech",
    url: "https://enrolla.com",
    role: "Web Developer",
    // TODO(franco): confirm overlap with SnapTrail (Apr–Jul 2026) or add a "part-time" / "concurrent" label
    period: "Apr 2026 — Present",
    location: "Australia · Remote",
    stack: ["Next.js", "TypeScript", "Supabase", "BigQuery", "Fivetran", "dbt"],
    defaultOpen: true,
    bullets: [
      "Built Fivetran → BigQuery → dbt ingestion and staging models for Google Ads and Meta Ads on a fixed sync schedule, consolidating spend, lead volume, and pacing so college teams stopped reconciling spreadsheets by hand.",
      "Implemented passwordless Supabase + Resend email-code authentication and server-enforced tenant filters on every BigQuery query, isolating each college's ad accounts, spend, and leads with zero cross-tenant exposure.",
      "Moved campaign pacing and spend rollups into pre-aggregated dbt marts keyed by tenant, channel, and date instead of querying raw ad tables per request, keeping dashboard query plans fast and predictable.",
      "Profiled dense Next.js reporting tables and Zustand filter state across multi-month date windows, eliminating unnecessary re-renders when switching date ranges, channel splits, and pacing targets.",
    ],
  },
  {
    index: "02",
    company: "SnapTrail",
    url: "https://snaptrail.app",
    role: "Mobile Developer",
    // TODO(franco): confirm overlap with Enrolla (Apr–Jul 2026) or add a "part-time" / "concurrent" label
    period: "May 2025 — Jul 2026",
    location: "Philippines · Remote",
    stack: ["React Native", "TypeScript", "Firebase", "Firestore"],
    bullets: [
      "Built real-time Firestore sync and CRUD flows in React Native, keeping live feeds consistent under intermittent mobile connectivity across iOS and Android.",
      "Designed and shipped an in-app group chat feature alongside targeted crash and stability fixes across iOS and Android to strengthen daily engagement and retention.",
      "Refactored legacy React Native screens into typed, modular TypeScript components while maintaining distributed GitHub PR reviews and CI/CD release schedules, improving runtime performance and engineer onboarding.",
    ],
  },
];
