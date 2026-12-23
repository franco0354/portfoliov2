export type Fact = {
  label: string;
  value: string;
  meta?: string;
};

export const about = {
  heading: "Engineering across the stack, from warehouse to interface.",
  lead: "I build web platforms, cross-platform mobile apps and the analytics pipelines behind them — owning architecture, tenant isolation and interface polish end to end.",
  paragraphs: [
    "Right now I work remotely as a Web Developer at Enrolla (Australia), building multi-tenant enrollment marketing analytics on Next.js, TypeScript, Supabase, Fivetran, BigQuery and dbt. Before Enrolla, I shipped real-time React Native and Firestore features at SnapTrail.",
    "I studied Computer Science at Immaculate College Institution (Major in Software Engineering, Minor in Data Science, GWA 1.50). I'd rather pay a small modeling cost upfront than debug runtime workarounds later — whether that means pre-aggregating ad data into dbt marts before the UI queries BigQuery, or object-pooling enemy waves in ReboluZyon so dense combat never drops a frame.",
  ],
  facts: [
    {
      label: "Current",
      value: "Web Developer at Enrolla",
      meta: "Australia · Remote",
    },
    {
      label: "Education",
      value: "BS Computer Science",
      meta: "Immaculate College Institution · GWA 1.50",
    },
    {
      label: "Award",
      value: "1st Place, Blitz Programming Competition",
      meta: "CCSIT IT Summit · Apr 2025",
    },
    {
      label: "Research",
      value: "Best in Research, ICT Capstone",
      meta: "Mar 2021",
    },
  ] satisfies Fact[],
} as const;
