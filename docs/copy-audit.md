# Copy Audit — francogregorio.com

Baseline inventory of all user-visible strings across `src/content/**`, `src/content/work/*.mdx`, `src/components/**`, `src/app/**`, and `src/lib/seo.ts`, with duplicates, near-duplicates (≥ 70% word overlap), Single-Home violations, and before/after repetition metrics.

---

## 1. User-Visible String Inventory (Baseline)

| File | Key / Element | Baseline Text | Surface | Audit Flag |
|---|---|---|---|---|
| `src/content/profile.ts` | `name` | `Franco Gregorio` | Global | Canonical |
| `src/content/profile.ts` | `role` | `Software Engineer` | Global | Canonical |
| `src/content/profile.ts` | `positioning` | `I build data-heavy web products, from the warehouse to the pixel.` | Hero `h1`, OG | Leave alone |
| `src/content/profile.ts` | `description` | `Software Engineer building multi-tenant Next.js & Supabase SaaS products, Fivetran/BigQuery/dbt analytics pipelines, and real-time React Native apps.` | Meta, JSON-LD, `/resume` | **Near-dup pitch** (`about.lead`, `about.paragraphs[0]`, `work.ts`); uses `multi-tenant`, `real-time`, `Fivetran/BigQuery/dbt` |
| `src/content/profile.ts` | `location` | `Bulacan, PH · GMT+8` | Header clock, Hero, About, Contact, Footer | **Single-Home violation (5× on `/`)** |
| `src/content/profile.ts` | `availability.label` | `Open to remote SWE roles` | Hero status pill | Primary home |
| `src/content/profile.ts` | `availability.detail` | `US · AU · NZ` | Popovers | Secondary detail |
| `src/content/profile.ts` | `email` | `francogregorio2004@gmail.com` | Contact, Footer, Palette, Mobile menu | **Single-Home violation (in Footer)** |
| `src/content/profile.ts` | `socials` | `GitHub`, `LinkedIn` | Contact, Footer, Palette, Mobile menu | **Single-Home violation (in both Contact & Footer)** |
| `src/content/about.ts` | `heading` | `Multi-tenant SaaS, warehouse pipelines, and real-time mobile.` | About `h2` | **Overused modifiers** (`multi-tenant`, `real-time`); re-lists domains |
| `src/content/about.ts` | `lead` | `I build multi-tenant SaaS products and the warehouse pipelines behind them — owning everything from Next.js interfaces and Supabase isolation to Fivetran, BigQuery and dbt models.` | About lead | **Near-dup pitch**; rhetorical em-dash; stack dump |
| `src/content/about.ts` | `paragraphs[0]` | `Right now I work remotely as a Software Engineer at Enrolla (Australia), building multi-tenant enrollment marketing analytics on Next.js, TypeScript, Supabase, Fivetran, BigQuery and dbt. Previously, I worked part-time as a Mobile Developer at SnapTrail, shipping real-time React Native and Firestore features.` | About prose | **Near-dup pitch**; restates Experience & Facts table; uses `multi-tenant`, `real-time`, `Fivetran/BigQuery/dbt` |
| `src/content/about.ts` | `paragraphs[1]` | `I completed 2nd-year standing coursework in Computer Science at Immaculate College Institution (Major in Software Engineering, Minor in Data Science, 1.50 / 1.00 GWA — Dean's List equivalent on the Philippine inverted scale) before pausing studies in March 2026 to work full-time in production engineering. I'd rather pay a small modeling cost upfront than debug runtime workarounds later — whether that means pre-aggregating ad data into dbt marts before the UI queries BigQuery, or object-pooling enemy waves in ReboluZyon so dense combat never drops a frame.` | About prose | **Restates Education row of Facts table**; 2 rhetorical em-dashes; 40+ word sentences |
| `src/content/about.ts` | `facts[0..3]` | `Current`, `Education`, `Award`, `Research` | About facts table, `/resume` | Canonical facts (standardize `Jul 2023 — Mar 2026` em-dash) |
| `src/content/experience.ts` | `experience[0]` (Enrolla) | 4 bullets (`Built...`, `Implemented...`, `Moved...`, `Profiled...`) | Experience, `/resume` | Overlaps case study phrasing; bullet 1 & 2 > 32 words |
| `src/content/experience.ts` | `experience[1]` (SnapTrail) | 4 bullets (`Built...`, `Designed and shipped...`, `Refactored...`, `Completed...`) | Experience, `/resume` | Tighten to ≤ 32 words; replace `Built` |
| `src/content/capabilities.ts` | `strongestTools` | `TypeScript`, `Next.js`, `Supabase`, `BigQuery · Fivetran · dbt` | Capabilities, `/resume` | Keep (1 of 3 allowed triple mentions) |
| `src/content/capabilities.ts` | `capabilityGroups[1].items[1]` | `Firestore Real-Time Sync` | Capabilities | Trim `Real-Time` → `Firestore` to stay ≤ 3 site-wide |
| `src/content/capabilities.ts` | `capabilityGroups[2]` | `Backend & Data`, `Supabase (Postgres, RLS, Auth)` | Capabilities | Shortened to `Data & APIs`, `Supabase`, `PostgreSQL` to prevent desktop truncation at 1280px/1440px |
| `src/content/work.ts` | `enrolla-analytics` | `timeline: "April 2026 — Present"`, `summary`, `glance` (no `seoDescription`) | Selected Work, `/work/enrolla-analytics` | Date format (`Apr`); `summary` reused as meta; `multi-tenant` 2×; `Built`/`Shipped` |
| `src/content/work.ts` | `messenger-app` | `role: "Solo · Full-Stack"`, `team: "Solo"`, `summary`, `seoDescription`, `glance` | Selected Work, `/work/messenger-app` | **90% near-dup** `summary`/`seoDescription`; `Solo` 3×; `real-time` 2× |
| `src/content/work.ts` | `pinoy-code-x` | `role: "Solo · Full-Stack"`, `team: "Solo"`, `summary`, `glance` (no `seoDescription`) | Selected Work, `/work/pinoy-code-x` | `Solo` 3×; `summary` reused as meta |
| `src/content/work.ts` | `reboluzyon` | `role: "Solo · Game & Web"`, `team: "Solo"`, `summary`, `seoDescription`, `glance` | Selected Work, `/work/reboluzyon` | **91% near-dup** `summary`/`seoDescription`; `Solo` 4× |
| `src/content/work.ts` | `weather-dashboard` | `role: "Solo · Frontend"`, `team: "Solo"`, `summary`, `seoDescription`, `glance` | Selected Work, `/work/weather-dashboard` | **Near-dup** `summary`/`seoDescription`; `Solo` 3× |
| `src/content/work.ts` | `todo-list` | `role: "Solo · Frontend"`, `team: "Solo"`, `summary`, `glance` (no `seoDescription`) | Selected Work, `/work/todo-list` | `Solo` 3×; `summary` reused as meta |
| `src/content/work-structure.ts` | `enrolla-analytics.folders[0].meta` | `Fivetran · BigQuery · dbt` | Case study Architecture tab | Redundant with child nodes immediately below |
| `src/content/work/enrolla-analytics.mdx` | `01 Problem`, `02 Approach`, `04 Results` | Restates `glance.problem`; `multi-tenant` 2× | Case study | De-duplicate `Problem`; keep `multi-tenant` 1× |
| `src/content/work/messenger-app.mdx` | `01 Problem`, `02 Approach`, `04 Results` | Restates `glance.problem`; `real-time` 3×; rhetorical em-dash | Case study | De-duplicate `Problem`; keep `real-time` 1× |
| `src/content/work/pinoy-code-x.mdx` | `01 Problem`, `02 Approach` | Restates `glance.problem`; 2 rhetorical em-dashes | Case study | De-duplicate `Problem`; remove rhetorical em-dashes |
| `src/content/work/reboluzyon.mdx` | `01 Problem`, `02 Approach` | Contains banned word `dynamic`; repeats `solo`; `Built`/`Built`; rhetorical em-dash | Case study | **Banned word (`dynamic`)**; remove `solo` & em-dash; vary verbs |
| `src/content/work/todo-list.mdx` | `01 Problem`, `02 Approach` | Restates `glance.problem` verbatim; 2 rhetorical em-dashes | Case study | De-duplicate `Problem`; remove rhetorical em-dashes |
| `src/content/work/weather-dashboard.mdx` | `01 Problem`, `02 Approach` | Restates `glance.problem`; rhetorical em-dash | Case study | De-duplicate `Problem`; remove rhetorical em-dash |
| `src/components/sections/hero.tsx` | CTAs, metadata `<dl>` | `View selected work`, `Résumé PDF`, `Bulacan, PH · GMT+8`, `Building since 2021`, `<Availability />` | Hero (`/`) | **Single-Home violation**: remove `Bulacan, PH · GMT+8` |
| `src/components/sections/about.tsx` | `SectionHeader.aside`, `figcaption`, `Tooltip` | `Bulacan, PH`, `Fig. 01 — Bulacan, PH`, `14.8° N · 120.9° E` | About (`/`) | **Single-Home violation**: remove `Bulacan, PH` from aside & caption |
| `src/components/sections/contact.tsx` | Availability, socials, CTA | `Bulacan, PH · GMT+8`, `Open to remote Software Engineer roles...`, `GitHub`, `LinkedIn`, `Résumé PDF` | Contact (`/`) | **Single-Home violation**: remove `GitHub` / `LinkedIn` (default home: Footer) |
| `src/components/sections/copy-email.tsx` | Email, buttons, toasts, tooltips | `Click to copy email`, `Could not copy email`, `Copy email`, `Open mail client` | Contact (`/`) | Microcopy: remove `Click to...`, standardize failure toast & `aria-label` |
| `src/components/layout/footer.tsx` | `Elsewhere`, bottom bar | `GitHub`, `LinkedIn`, `Résumé PDF`, `Email`, `Bulacan, PH · GMT+8` | Footer (global) | **Single-Home violations**: remove `Résumé PDF`, `Email`, and `Bulacan, PH · GMT+8` |
| `src/components/layout/availability.tsx` | Trigger `aria-label`, popover | `Open to remote SWE roles — open availability details`, repeats `Bulacan, PH (GMT+8)`, `Could not copy email` | Hero popover | Microcopy: remove em-dash, trim repeated location, standardize failure toast |
| `src/components/layout/command-palette.tsx` | Actions, empty state, toasts | `Copy email address`, `Preview Résumé`, `Toggle Reduce Motion`, `Nothing matches that.` | Palette (global) | Microcopy: verb+object, sentence case, actionable empty state, standard toast |
| `src/components/layout/more-menu.tsx` | Tooltip, labels | `More & Résumé`, `Documents & Writing`, `Web Résumé`, `Preview Résumé`, `RSS Feed`, `Command Menu` | Header menu | Microcopy: sentence case |
| `src/components/layout/mobile-menu.tsx` | Quick actions, toasts | `Preview CV`, `Email copied to clipboard` | Mobile drawer | Standardize `CV` → `résumé` and toast copy |
| `src/components/sections/work/selected-work.tsx` | Empty state | `No projects match all selected tags.` | Selected Work | One-line empty state with next step |
| `src/components/sections/work/work-filter.tsx` | Empty list, Clear button | `No matching stack tags.`, `Clear` (`aria-label="Clear stack filters"`) | Selected Work | Actionable empty state; match visible label |
| `src/components/case-study/mdx-blocks.tsx` | `ReboluzyonSystemsDiagram`, figcaptions | `dynamic house loot spawners`, `Fig. 01 — ...` | Case studies | **Banned word (`dynamic`)**; replace rhetorical em-dashes |
| `src/components/case-study/gallery.tsx` | Button | `Fullscreen` | Case studies | Microcopy: verb + object (`View fullscreen`) |
| `src/components/case-study/next-project.tsx` | FlipButton back | `Open dossier` | Case studies | Clearer microcopy (`Open case study`) |
| `src/components/notes/copy-note-link.tsx` | Failure toast, `aria-label` | `Copy failed` / `Copy the page address...` | `/notes/[slug]` | Standard failure toast; match visible label |
| `src/components/notes/notes-filter.tsx` | Empty states | `No matching tags.`, `No notes match the selected tags.` | `/notes` | Add next step in one line |
| `src/components/resume/resume-actions.tsx` | Buttons | `Download PDF`, `Print`, `Preview` | `/resume` | Microcopy: verb + object (`Print résumé`, `Preview résumé`) |
| `src/components/ui/resume-preview-dialog.tsx` | Header, role separator | `Résumé Preview`, `— {role.role}` | Preview modal | Sentence case; replace rhetorical em-dash |
| `src/app/layout.tsx` | Metadata `title`, RSS title | `Franco Gregorio — Software Engineer` | Global SEO | Standardize separator to `·` (`Franco Gregorio · Software Engineer`) |
| `src/app/not-found.tsx` | Subhead | `Here’s what is — or press ⌘K / Ctrl K to jump anywhere.` | 404 page | Remove rhetorical em-dash |
| `src/app/notes/page.tsx` | Empty state, CTA | 2-sentence empty state, `Selected Work` | `/notes` | One-line empty state + verb+object CTA (`View selected work`) |
| `src/app/resume/page.tsx` | Metadata | `openGraph`/`twitter` reuse `profile.description`; em-dash in description | `/resume` | Unique route meta description (≤ 160 chars) |

---

## 2. Before vs. After Repetition & Quality Metrics

> Measured via `copy-check.mjs` across `src/content/**`, `src/content/work/*.mdx`, and hardcoded component copy.

| Metric | Before | After | Target |
|---|---:|---:|---|
| Banned words (`dynamic`, etc. in visible copy) | 2 (`reboluzyon.mdx`, `mdx-blocks.tsx`) | 0 | 0 |
| `Bulacan` / `PH` / `GMT+8` on `/` | 5 (Header, Hero, About aside+caption, Contact, Footer) | 2 (Header clock, Contact availability) | ≤ 2 (Header, Contact) |
| `Résumé PDF` on `/` | 3 (Hero, Contact, Footer) | 2 (Hero CTA, Contact RippleButton) | ≤ 2 (never in Footer) |
| `GitHub` / `LinkedIn` on `/` | 2 primary surfaces (Contact + Footer) | 1 primary surface (Footer "Elsewhere") | 1 primary surface (Footer) |
| Email on `/` | 2 (Contact + Footer) | 1 (Contact) | 1 (Contact) |
| `multi-tenant` (site-wide) | 8 | 3 (`profile.ts`, `work.ts`, `enrolla-analytics.mdx`) | ≤ 3 (≤ 1/section) |
| `real-time` (site-wide) | 10 | 3 (`experience.ts`, `work.ts`, `messenger-app.mdx`) | ≤ 3 (≤ 1/section) |
| `Fivetran / BigQuery / dbt` prose combo (site-wide) | 7 | 3 (`profile.ts`, `experience.ts`, `capabilities.ts` strongestTools) | ≤ 3 (≤ 1/section) |
| `Solo` (site-wide) | 17 (role + team + prose) | 5 (1× per solo project, `team` field only) | 5 (1× per solo project, `team` only) |
| Rhetorical em-dashes (` — `) in prose | 13 | 0 (5 remaining are strictly date ranges) | 0 (date ranges only) |
| Repeated 8+ word sentences | 0 exact / 2 near-dups ≥ 70% | 0 exact / 0 near-dups ≥ 70% | 0 exact / 0 near-dups |
| Duplicate route meta descriptions | 4 (`resume` OG/TW + 3 work items reusing `summary`) | 0 | 0 |

### Top Word & 3-Gram Frequencies (Before vs. After)

- **Top words (before):** `supabase(33)`, `next.js(30)`, `typescript(19)`, `react(17)`, `bigquery(17)`, `live(17)`, `solo(17)`, `dbt(16)`, `2026(15)`, `tenant(15)`, `google(14)`, `tailwind(14)`, `css(14)`, `dark(14)`, `workspace(14)`, `telemetry(14)`
- **Top words (after):** `next.js(31)`, `supabase(30)`, `typescript(20)`, `react(18)`, `workspace(17)`, `google(16)`, `2026(15)`, `dbt(14)`, `tenant(14)`, `css(14)`, `dark(14)`, `web(13)`, `vs.(13)`, `date(13)`, `tailwind(13)`, `bigquery(12)` (`solo` dropped from 17 to 5; `bigquery` dropped from 17 to 12; `live` dropped from 17 to 11)
- **Top 3-grams ≥ 3× (before):** `"wave survival and"(7)`, `"survival and battle"(7)`, `"and battle royale"(7)`, `"unity 6 c#"(6)`, `"battle royale modes"(6)`, `"next.js typescript supabase"(4)`, `"bigquery fivetran dbt"(4)`, `"google and meta"(4)`, `"reactions and voice"(4)`, `"pinoy code x"(4)`, `"live on vercel"(4)`, `"react 19 typescript"(4)`, `"email google and"(4)`, `"google and facebook"(4)`, `"and facebook oauth"(4)`, `"light and dark"(4)`, `"fivetran bigquery and"(3)`, `"google ads and"(3)`
- **Top 3-grams ≥ 3× (after, justified):**
  - Proper game/product/provider names required across cards, galleries, architecture trees, and MDX: `"unity 6 c#"(7)`, `"wave survival and"(5)`, `"survival and battle"(5)`, `"and battle royale"(5)`, `"email google and"(6)`, `"google and facebook"(6)`, `"and facebook oauth"(5)`, `"google ads and"(4)`, `"ads and meta"(4)`, `"and meta ads"(4)`, `"pinoy code x"(4)`, `"light and dark"(4)`, `"reactions and voice"(4)`
  - Stack chip arrays (locked facts across `experience.ts`, `capabilities.ts`, `work.ts`): `"bigquery fivetran dbt"(4)`, `"next.js typescript supabase"(3)`, `"supabase bigquery fivetran"(3)`
  - Case study section headings (MDX template): `"problem approach key"(5)`, `"approach key decisions"(5)`, `"key decisions trade-offs"(5)`
