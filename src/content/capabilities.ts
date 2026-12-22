export type CapabilityGroup = {
  index: string;
  title: string;
  items: string[];
};

export const capabilityGroups: CapabilityGroup[] = [
  {
    index: "01",
    title: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Zustand", "HTML5 & CSS3", "Webflow"],
  },
  {
    index: "02",
    title: "Mobile",
    items: [
      "React Native",
      "Firestore Real-Time Sync",
      "In-App Messaging",
      "Cross-Platform UI",
      "Firebase Auth",
    ],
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
      "REST APIs",
      "Resend",
    ],
  },
  {
    index: "04",
    title: "Infra & Tools",
    items: ["Git & GitHub", "Docker", "CI / CD", "Vercel", "Unity 6 & C#"],
  },
];

export const marqueeRows: [string[], string[]] = [
  ["TypeScript", "Next.js", "React", "React Native", "Supabase", "BigQuery", "dbt", "Fivetran"],
  ["Node.js", "Firebase", "SQL", "MySQL", "Tailwind CSS", "Zustand", "Docker", "Vercel"],
];
