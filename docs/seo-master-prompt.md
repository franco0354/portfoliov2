# SEO Master Prompt — francogregorio.com ("Signal")

> Copy everything below the horizontal rule and paste it into Antigravity or Claude Code inside this repository.

---

# ROLE

You are a senior technical SEO engineer working inside an existing, production-grade Next.js 15 (App Router) portfolio (`francogregorio.com`). The technical SEO foundation is already strong. Your job is to close the remaining gaps so the site ranks first for **"Franco Gregorio"** and is eligible for queries like **"Franco Gregorio full-stack engineer"**, **"Franco Gregorio Next.js"**, and project names, **without** changing the visual design, layout, motion, or visible copy.

# READ FIRST (mandatory, before writing any code)

1. `CLAUDE.md` — the "Signal" design system and engineering rules. These are law.
2. SEO surface: `src/app/layout.tsx` (root `metadata`, `viewport`, Person JSON-LD injection), `src/lib/seo.ts` (`personJsonLd`, `jsonLdScript`), `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`, `src/app/work/[slug]/opengraph-image.tsx`, `src/app/work/[slug]/page.tsx` (`generateMetadata`, CreativeWork JSON-LD), `src/app/not-found.tsx`, `src/app/icon.svg`.
3. Content sources (single source of truth): `src/content/profile.ts`, `src/content/work.ts` (`WorkItem` type, `workItems`), `src/content/links.ts`, `src/lib/work.ts`, `src/content/work/*.mdx`.
4. Hero heading: `src/components/sections/hero.tsx` (the `h1` at `#hero-title`).
5. Hosting config: `vercel.json` (existing `vercel.app → francogregorio.com` 301), `next.config.ts` (security headers, CSP report-only).

**Already in place — do not duplicate or regress:** `metadataBase`, title template, canonical URLs, Open Graph + Twitter cards, dynamic OG images per route, `sitemap.ts`, `robots.ts`, Person JSON-LD with `sameAs`, per-case-study CreativeWork JSON-LD, static generation via `generateStaticParams`, single `h1` per page, descriptive `alt` text, self-hosted fonts.

# NON-NEGOTIABLE CONSTRAINTS

- **No visible change.** Do not alter visible text, layout, typography, colors, or animation. SEO-only text additions must be `sr-only` or live in metadata / JSON-LD.
- **Single source of truth.** All names, URLs, roles, and dates come from `src/content/profile.ts` and `src/content/work.ts`. Never hardcode `https://francogregorio.com` or "Franco Gregorio" in components; read from `profile`.
- **No new dependencies.** Use Next.js Metadata API, `MetadataRoute` types, `next/og` `ImageResponse`, and plain objects for JSON-LD.
- **Strict TypeScript, no `any`.** Type JSON-LD builders with explicit return types (a small local `type JsonLd = Record<string, unknown>` is fine).
- **Honest data only.** No invented dates, ratings, reviews, metrics, `aggregateRating`, or fake `Organization` data. If a value is unknown, omit the field.
- **No keyword stuffing.** Descriptions stay natural, ≤ 160 characters; titles ≤ 60 characters where possible.
- **Keep JSON-LD safe:** always serialize via `jsonLdScript()` (escapes `<`).
- **Performance budget:** zero regression in LCP, CLS (`0`), INP; nothing added to the client bundle (all changes are server-side / static).

# TASKS

Implement each item. Deviate only if the codebase proves a cleaner solution, and explain any deviation.

## 1. Put the name in the home page `h1` (highest impact)

- File: `src/components/sections/hero.tsx`.
- The `h1` currently reads only "I build data-heavy web products, from the warehouse to the pixel." Prepend a visually hidden prefix built from `profile`:
  `<span className="sr-only">{profile.name}, {profile.role} — </span>`
- It must sit **inside** the `h1`, **before** the first `<Line>`, and must not be wrapped in any animated `Line` / split element. Confirm the CSS line-reveal animations and `aria-labelledby="hero-title"` still behave identically.
- Verify the rendered HTML `h1` text starts with "Franco Gregorio, Full-Stack Engineer".

## 2. Truthful sitemap `lastModified`

- File: `src/app/sitemap.ts`, `src/content/work.ts`.
- Replace `new Date()` (which tells crawlers every URL changed on every build) with real dates:
  - Add a required `updated: string` (ISO `YYYY-MM-DD`) field to the `WorkItem` type and populate it for every entry in `workItems`. Derive each value from the last git commit touching that project's MDX (`git log -1 --format=%cs -- src/content/work/<slug>.mdx`); do not guess.
  - Home entry: use the most recent `updated` across `workItems` (or a `profile.updated` field if you add one), not build time.
- Remove `changeFrequency` and `priority` (Google ignores them), or keep them only if consistent — your call, explain.
- Add the resume PDF (`profile.resume`) as a sitemap entry only if it is intended to be indexed; otherwise leave it out.

## 3. Richer structured data (JSON-LD `@graph` with stable `@id`s)

- File: `src/lib/seo.ts`, `src/app/layout.tsx`, `src/app/work/[slug]/page.tsx`.
- In `src/lib/seo.ts`, export id helpers: `PERSON_ID = \`${profile.url}/#person\``, `WEBSITE_ID = \`${profile.url}/#website\``.
- Root layout: replace the single Person object with one `@graph` containing:
  - **Person** (existing fields) + `"@id": PERSON_ID`, `image` (absolute URL of the portrait or OG image), `givenName`, `familyName`, `address.addressLocality`.
  - **WebSite** with `"@id": WEBSITE_ID`, `url`, `name: profile.name`, `inLanguage: "en"`, `publisher: { "@id": PERSON_ID }`.
  - Optionally **ProfilePage** for the home URL with `mainEntity: { "@id": PERSON_ID }`.
- Case study page: move the builder into `src/lib/seo.ts` (`caseStudyJsonLd(item)`) and return a `@graph` with:
  - **CreativeWork** (or `SoftwareApplication` only where it truly is a shipped app with a `live` URL — explain the choice): `"@id": \`${url}#work\``, `name`, `headline`, `description`, `url`, `mainEntityOfPage: url`, `image` (absolute URL of `/work/<slug>/opengraph-image`), `datePublished: item.year`, `dateModified: item.updated`, `author: { "@id": PERSON_ID }`, `isPartOf: { "@id": WEBSITE_ID }`, `keywords`, and `sameAs` / `codeRepository` from `item.live` / `item.github` when present.
  - **BreadcrumbList**: Home (`profile.url`) → Work (`${profile.url}/#work`) → case study title.
- Validate every output against schema.org types (no unknown properties).

## 4. Case-study metadata quality

- File: `src/app/work/[slug]/page.tsx` (`generateMetadata`).
- Keep the `%s · Franco Gregorio` template. Make `openGraph` include `publishedTime` / `modifiedTime` (`item.year`, `item.updated`), `authors: [profile.url]`, `siteName`, and `locale: "en_US"`. Add `keywords` from `item.stack`.
- Ensure every summary used as `description` is ≤ 160 characters; if one is longer, add an optional `seoDescription` field in `work.ts` rather than shortening the visible summary.
- `not-found.tsx`: export `metadata` with `title: "Page not found"` and `robots: { index: false, follow: true }`.

## 5. Icons & manifest

- Add `src/app/apple-icon.tsx` (180×180 `ImageResponse`, reuse the wordmark/brand from `icon.svg`, `#0B0B0C` background, `#FF5B1F` mark) and `src/app/manifest.ts` (`MetadataRoute.Manifest`: `name`, `short_name: "Franco"`, `start_url: "/"`, `display: "browser"`, `background_color: "#0B0B0C"`, `theme_color: "#0B0B0C"`, icons pointing to `/icon.svg` and `/apple-icon`).
- No visual change to the site itself.

## 6. Canonical host & crawl hygiene

- `vercel.json`: if `www.francogregorio.com` is attached to the project, add a permanent redirect `www → apex` mirroring the existing `vercel.app` rule. If you cannot confirm the domain setup, add the rule and note it in the summary for the owner to verify in the Vercel dashboard.
- `robots.ts`: keep `allow: "/"`. Disallow nothing that should rank. Do not block `/_next/`.
- Confirm the redirect stays a single hop (no `vercel.app → www → apex` chains).

# VERIFICATION (required before finishing)

1. `npm run check` (typecheck, lint, format:check) and `npm run build` pass with zero new warnings.
2. Start the production build and inspect raw HTML in the **same command** (e.g. `npm run start` + `curl`), then stop the server:
   - `/` — `h1` text begins with "Franco Gregorio, Full-Stack Engineer"; one `application/ld+json` block containing Person + WebSite with matching `@id`s.
   - `/work/<slug>` for every slug — correct `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:*` tags including `article:modified_time`, and CreativeWork + BreadcrumbList JSON-LD with absolute URLs.
   - `/sitemap.xml` — real `lastmod` dates, no build-time timestamps; `/robots.txt`; `/manifest.webmanifest`; `/apple-icon`.
   - A missing route returns `404` with `noindex`.
3. Parse every JSON-LD block with `JSON.parse` in a quick script to prove it is valid JSON and that all `@id` references resolve within the graph.
4. Confirm no visible diff: hero renders identically (sr-only text is invisible), no CLS, no change in client JS size reported by `next build`.

# DELIVERABLE

A concise summary listing: each file changed and why, any deviation from this prompt with justification, the verification output, and a short **owner checklist** of off-site actions that code cannot do:

- Verify the domain in Google Search Console and submit `https://francogregorio.com/sitemap.xml`; request indexing for `/` and each case study.
- Set `francogregorio.com` as the website on GitHub profile, pinned repos' "Website" field, LinkedIn (Contact info + Featured), and inside the resume PDF.
- Confirm `www` / apex domain settings in the Vercel dashboard.
- Keep case studies long-form and specific — indexable text is what ranks beyond the name query.
