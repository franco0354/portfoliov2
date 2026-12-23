import { GITHUB_HANDLE, GITHUB_URL } from "@/content/links";

/**
 * Identity and contact details. This is the single source of truth: the header,
 * hero, contact section, JSON-LD, OG images and command palette all read from here.
 */

export type Social = {
  label: string;
  handle: string;
  href: string;
};

export const profile = {
  name: "Franco Gregorio",
  firstName: "Franco",
  role: "Full-Stack Engineer",
  positioning: "I build data-heavy web products, from the warehouse to the pixel.",
  description:
    "Franco Gregorio is a full-stack engineer in Bulacan, Philippines, building multi-tenant Next.js platforms, real-time React Native apps and BigQuery/dbt analytics pipelines.",
  location: {
    city: "Bulacan",
    region: "Bulacan",
    country: "Philippines",
    countryCode: "PH",
    timeZone: "Asia/Manila",
    utcLabel: "GMT+8",
  },
  since: 2021,
  availability: {
    open: true,
    label: "Open to full-stack roles",
    detail: "Remote",
  },
  email: "francogregorio2004@gmail.com",
  url: "https://francogregorio.com",
  resume: "/FrancoGregorioResume.pdf",
  socials: [
    { label: "GitHub", handle: GITHUB_HANDLE, href: GITHUB_URL },
    {
      label: "LinkedIn",
      handle: "franco-gregorio-dev",
      href: "https://www.linkedin.com/in/franco-gregorio-dev",
    },
  ] satisfies Social[],
  currentCompany: { name: "Enrolla", url: "https://enrolla.com" },
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];
