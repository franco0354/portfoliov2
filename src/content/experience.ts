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
      "Engineered and maintained end-to-end analytics pipelines ingesting Google and Meta ad platform data through Fivetran into BigQuery and dbt for client reporting.",
      "Architected multi-tenant web application features with strict tenant-level data isolation, role-based access and Supabase authentication.",
      "Modeled raw warehouse datasets into structured analytics layers powering real-time dashboards and campaign pacing views.",
      "Built responsive reporting interfaces and operational dashboards in Next.js, React, TypeScript and Tailwind CSS.",
      "Profiled and optimized frontend rendering and backend query performance across high-volume reporting views.",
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
      "Built real-time Firestore data synchronization and CRUD workflows supporting live content updates in cross-platform React Native apps.",
      "Designed and shipped an in-app group chat feature alongside critical stability fixes to improve user engagement and session retention.",
      "Collaborated across a distributed engineering team through GitHub pull requests, structured code reviews and CI/CD release workflows.",
      "Refactored legacy mobile components to improve runtime performance, long-term maintainability and onboarding speed for new engineers.",
    ],
  },
];
