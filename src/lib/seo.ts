import { profile } from "@/content/profile";

/** schema.org Person, rendered once in the root layout. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.url,
    email: `mailto:${profile.email}`,
    jobTitle: profile.role,
    description: profile.description,
    address: {
      "@type": "PostalAddress",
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
  };
}

/** Serialize JSON-LD safely for inline <script> (escapes `<`). */
export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
