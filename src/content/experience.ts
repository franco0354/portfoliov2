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
      // TODO(franco): add real number — replace [N ad accounts / N rows synced daily]
      "Built Fivetran -> BigQuery -> dbt ingestion and staging models for Google Ads and Meta Ads so college teams stopped reconciling spreadsheets by hand, syncing [N ad accounts / N rows daily] on a fixed schedule.",
      // TODO(franco): add real number — replace [N college tenants]
      "Implemented passwordless Supabase + Resend authentication and server-enforced tenant filters on every BigQuery query to isolate [N college tenants] with zero cross-tenant exposure.",
      // TODO(franco): add real number — replace [X s -> Y ms]
      "Moved campaign pacing and spend rollups into pre-aggregated dbt marts instead of querying raw ad tables per request, cutting dashboard query times from [X s -> Y ms].",
      // TODO(franco): add real number — replace [X ms -> Y ms]
      "Profiled dense Next.js reporting tables and Zustand filter state across multi-month date windows, bringing filter interaction latency from [X ms -> Y ms].",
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
      // TODO(franco): add real number — replace [N active users / N daily writes]
      "Built real-time Firestore sync and CRUD flows in React Native under intermittent mobile connectivity, keeping live feeds consistent across [N active users / N daily writes].",
      // TODO(franco): add real number — replace [X% crash-free sessions / X% retention change]
      "Shipped in-app group chat alongside targeted crash fixes across iOS and Android, lifting stability and engagement to [X% crash-free sessions / X% retention].",
      // TODO(franco): add real number — replace [specific metric and X%]
      "Refactored legacy React Native screens into typed, modular components while keeping distributed PR reviews and CI/CD releases on schedule, reducing [screen render time / bug rate / onboarding time] by [X%].",
    ],
  },
];
