export type CapabilityGroup = {
  index: string;
  title: string;
  items: string[];
};

export const strongestTools = [
  "TypeScript",
  "Next.js",
  "Supabase",
  "BigQuery · Fivetran · dbt",
] as const;

export const capabilityGroups: CapabilityGroup[] = [
  {
    index: "01",
    title: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Zustand", "shadcn/ui", "Radix UI"],
  },
  {
    index: "02",
    title: "Mobile",
    items: ["React Native", "Firestore", "Firebase Auth"],
  },
  {
    index: "03",
    title: "Data & APIs",
    items: [
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Firebase",
      "SQL & MySQL",
      "REST APIs",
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
