import { profile } from "@/content/profile";
import type { WorkItem } from "@/content/work";

export type JsonLd = Record<string, unknown>;

export const PERSON_ID = `${profile.url}/#person` as const;
export const WEBSITE_ID = `${profile.url}/#website` as const;

/** Site-wide schema.org @graph (Person + WebSite), rendered once in the root layout. */
export function siteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: profile.name,
        givenName: profile.firstName,
        familyName: profile.lastName,
        url: profile.url,
        image: `${profile.url}/opengraph-image`,
        email: `mailto:${profile.email}`,
        jobTitle: profile.role,
        description: profile.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.location.city,
          addressRegion: profile.location.region,
          addressCountry: profile.location.countryCode,
        },
        worksFor: {
          "@type": "Organization",
          name: profile.currentCompany.name,
          url: profile.currentCompany.url,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Immaculate College Institution",
        },
        knowsAbout: [
          "TypeScript",
          "React",
          "Next.js",
          "React Native",
          "Node.js",
          "Supabase",
          "Firebase",
          "BigQuery",
          "dbt",
          "Fivetran",
        ],
        sameAs: profile.socials.map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: profile.url,
        name: profile.name,
        description: profile.description,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}

/** Per-case-study schema.org @graph (CreativeWork + BreadcrumbList). */
export function caseStudyJsonLd(item: WorkItem): JsonLd {
  const url = `${profile.url}/work/${item.slug}`;
  const description = item.seoDescription ?? item.summary;

  const workNode: JsonLd = {
    "@type": item.github ? ["CreativeWork", "SoftwareSourceCode"] : "CreativeWork",
    "@id": `${url}#work`,
    name: item.title,
    headline: item.title,
    description,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    inLanguage: "en",
    datePublished: item.year,
    dateModified: item.updated,
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    keywords: item.stack.join(", "),
    ...(item.live ? { sameAs: item.live } : {}),
    ...(item.github ? { codeRepository: item.github } : {}),
  };

  const breadcrumbNode: JsonLd = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: profile.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work",
        item: `${profile.url}/#work`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.title,
        item: url,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [workNode, breadcrumbNode],
  };
}

/** Serialize JSON-LD safely for inline <script> (escapes `<`). */
export function jsonLdScript(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
