import { GITHUB_HANDLE, GITHUB_URL } from "@/content/links";
import { hasPublishedNotes } from "@/content/notes";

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
  lastName: "Gregorio",
  role: "Full-Stack Engineer",
  positioning: "I build data-heavy web products, from the warehouse to the pixel.",
  description:
    "Full-Stack Engineer in Bulacan, PH building data-heavy web products — multi-tenant Next.js platforms, BigQuery/dbt pipelines, and real-time React Native apps.",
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
  /** Optional scheduling link (E1). Leave undefined to hide booking CTAs. */
  booking: undefined as string | undefined,
  /** Optional typical response time shown in Contact (E2). */
  replyTime: undefined as string | undefined,
  url: "https://francogregorio.com",
  resume: "/FrancoGregorioResume.pdf",
  /** Last profile / résumé content update (ISO YYYY-MM-DD) for sitemap lastModified. */
  updated: "2026-12-25",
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

/** Owner decision E8: include Notes in primary nav once ≥ 1 note is published. */
const SHOW_NOTES_NAV = true;

export const nav: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  ...(SHOW_NOTES_NAV && hasPublishedNotes ? [{ label: "Notes", href: "/notes" }] : []),
  { label: "Contact", href: "/#contact" },
];
