// TODO(franco): replace with unmasked portrait — swap the import path on the line below
import portraitImage from "@/assets/img/portrait.png";

export type Fact = {
  label: string;
  value: string;
  meta?: string;
};

export const aboutPortrait = portraitImage;

export const about = {
  heading: "Model the data first. Keep the interface calm.",
  lead: "I work best owning a feature from schema to screen, paying a small modeling cost upfront instead of patching runtime workarounds later.",
  paragraphs: [
    "In March 2026 I paused my Computer Science degree to work full-time in remote production engineering. Working across web products, mobile clients and analytics pipelines taught me that most UI bugs start as unclear data boundaries.",
    "That habit shows up across my work, whether pre-aggregating ad spend into warehouse marts before a dashboard queries it, or object-pooling enemy waves in ReboluZyon so dense combat holds a steady frame rate.",
  ],
  facts: [
    {
      label: "Current",
      value: "Software Engineer at Enrolla",
      meta: "Enrollment Analytics (EdTech) · Australia · Remote",
    },
    {
      label: "Education",
      value: "BS Computer Science Coursework (2nd-Year Standing)",
      meta: "Immaculate College Institution · Major: Software Engineering, Minor: Data Science · Jul 2023 — Mar 2026 · 1.50 / 1.00 GWA (1.00 = highest; Dean's List equivalent)",
    },
    {
      label: "Award",
      value: "1st Place, Blitz Programming Competition",
      meta: "CCSIT IT Summit · vs. 2nd–4th year CS/IT students · Apr 2025",
    },
    {
      label: "Research",
      value: "Best in Research, ICT Capstone",
      meta: "Mar 2021",
    },
  ] satisfies Fact[],
} as const;
