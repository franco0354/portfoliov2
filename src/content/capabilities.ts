export type CapabilityGroup = {
  index: string;
  title: string;
  items: string[];
};

export const strongestTools = ["TypeScript", "Next.js", "Supabase", "BigQuery & dbt"] as const;

export const capabilityGroups: CapabilityGroup[] = [
  {
    index: "01",
    title: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Zustand", "Webflow"],
  },
  {
    index: "02",
    title: "Mobile",
    items: ["React Native", "Firestore Real-Time Sync", "Firebase Auth"],
  },
  {
    index: "03",
    title: "Backend & Data",
    items: [
      "Node.js",
      "Supabase",
      "Firebase",
      "SQL & MySQL",
      "Python",
      "Google BigQuery",
      "Fivetran",
      "dbt",
      "Resend",
    ],
  },
  {
    index: "04",
    title: "Infra & Tools",
    items: ["Git & GitHub", "Docker", "CI / CD", "Vercel", "Unity 6 & C#"],
  },
];
