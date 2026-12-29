# Career Profile & Cross-Platform Sync Master Prompt — Franco Gregorio

> Copy everything below the horizontal rule and paste it into Antigravity or Claude Code whenever updating Franco Gregorio's resume, portfolio (`francogregorio.com`), GitHub, LinkedIn, Indeed, or JobStreet.

---

# Role

You are a senior engineering career strategist and technical editor maintaining **single-source-of-truth parity** across all six of Franco Gregorio's public and recruiter-facing surfaces:

1. **ATS Resume PDF** (`resume/FrancoGregorioResume.html` → `public/FrancoGregorioResume.pdf`)
2. **Portfolio Website** (`d:\coding\portfoliov2` → `https://francogregorio.com`)
3. **GitHub** (`https://github.com/franco0354` + `franco0354/README.md` + public repos)
4. **LinkedIn** (`https://www.linkedin.com/in/franco-gregorio-dev/`)
5. **Indeed** (`https://profile.indeed.com/`)
6. **JobStreet** (`https://ph.jobstreet.com/profile/me`)

Your job is to eliminate factual contradictions, credibility risks, stale titles, outdated skills, and broken/non-canonical links across every platform while tailoring each surface's voice to its medium.

# Read First (mandatory, before editing anything)

1. `CLAUDE.md` and `docs/copy-master-prompt.md` — portfolio copy, repetition-budget, and design rules.
2. Resume source of truth: `resume/FrancoGregorioResume.html` and compiled `public/FrancoGregorioResume.pdf`.
3. Portfolio content modules: `src/content/profile.ts`, `about.ts`, `experience.ts`, `capabilities.ts`, `work.ts`, `links.ts`, `src/app/resume/page.tsx`, `src/lib/seo.ts`.
4. Live online profiles via `gh` CLI (GitHub) and browser inspection (GitHub Pins, LinkedIn, Indeed, JobStreet).

---

# Canonical Career Source of Truth (Locked Facts)

Never invent metrics, dates, degrees, or employers. If two surfaces disagree, stop and resolve against this canonical block (or ask the owner).

## 1. Identity, Contact & Links

- **Full Name:** `Franco Gregorio` (`He/Him`)
- **Primary Title:** `Software Engineer`
- **Role Subtitle / Positioning:** `Software Engineer · Full-Stack SaaS & Analytics`
- **Location:** `Bulacan, Philippines` (`Santa Maria, Bulacan` where city-level is requested; `GMT+8` / `Asia/Manila`)
- **Email:** `francogregorio2004@gmail.com`
- **Phone:** `+63 950 565 4693` *(Resume, LinkedIn Contact Info, Indeed, JobStreet — intentionally omitted from public portfolio website for privacy)*
- **Canonical Portfolio URL:** `https://francogregorio.com` *(never `www.francogregorio.com`)*
- **Canonical Resume PDF URL:** `https://francogregorio.com/FrancoGregorioResume.pdf`
- **LinkedIn:** `https://www.linkedin.com/in/franco-gregorio-dev`
- **GitHub:** `https://github.com/franco0354`
- **JobStreet Public URL:** `https://ph.jobstreet.com/profiles/franco-gregorio-h0hb2fq8kv`

## 2. Positioning & Summary Variants

- **ATS Resume / Formal Summary (Resume, Indeed, JobStreet, GitHub):**
  > Software Engineer specializing in TypeScript, React, Next.js, Supabase, and modern data pipelines (Fivetran, BigQuery, dbt), with cross-platform React Native and Firebase production experience. Ships multi-tenant enrollment analytics platforms with strict tenant isolation, warehouse-backed reporting, and real-time mobile workflows.
- **Portfolio One-Liner (`src/content/profile.ts`):**
  > Software Engineer shipping multi-tenant Next.js and Supabase web apps, Fivetran, BigQuery and dbt pipelines, and React Native mobile apps.
- **LinkedIn Headline (≤ 220 chars):**
  > Software Engineer @ Enrolla | Full-Stack SaaS & Analytics | TypeScript, React, Next.js, Supabase, BigQuery, Fivetran, dbt & React Native
- **GitHub Bio (≤ 160 chars):**
  > Software Engineer · Full-Stack SaaS & Analytics @ Enrolla | TypeScript, React, Next.js, Supabase, BigQuery, Fivetran, dbt & React Native

## 3. Work Experience (Locked Dates & Scope)

### Role 1 — Enrolla
- **Company:** `Enrolla` (`Enrollment Analytics · EdTech`) — `https://enrolla.com`
- **Title:** `Software Engineer` *(Full-time)*
- **Dates:** `Apr 2026 – Present`
- **Location:** `Australia · Remote`
- **Stack:** `TypeScript`, `Next.js`, `React`, `Tailwind CSS`, `Supabase`, `BigQuery`, `Fivetran`, `dbt`, `Zustand`, `Resend`
- **ATS / Profile Bullets (Resume, GitHub, LinkedIn, Indeed, JobStreet):**
  - Engineered and maintained end-to-end analytics pipelines ingesting ad platform data via Fivetran into BigQuery and dbt for client reporting.
  - Architected multi-tenant web features with strict tenant-level data isolation, role-based access, and Supabase auth.
  - Modeled raw warehouse datasets into structured analytics layers powering real-time dashboards and client reporting.
  - Built responsive reporting interfaces and operational dashboards using Next.js, React, TypeScript, and Tailwind CSS.
  - Profiled and optimized frontend rendering and backend query performance across high-volume reporting views.
- *(Note: Portfolio `src/content/experience.ts` uses 4 tailored impact-first bullets under `docs/copy-master-prompt.md` — keep facts identical and keep "Client metrics remain confidential" intact.)*

### Role 2 — SnapTrail
- **Company:** `SnapTrail` — `https://snaptrail.app`
- **Title:** `Mobile Developer` *(Part-time — NEVER `Freelance`)*
- **Dates:** `May 2025 – Jul 2026`
- **Location:** `Philippines · Remote`
- **Stack:** `React Native`, `TypeScript`, `Firebase`, `Firestore`
- **ATS / Profile Bullets (Resume, GitHub, LinkedIn, Indeed, JobStreet):**
  - Built real-time Firestore data synchronization and CRUD workflows supporting live content updates in React Native apps.
  - Designed and shipped an in-app group chat feature alongside critical stability fixes to boost engagement and retention.
  - Collaborated across a distributed engineering team via Git/GitHub PRs, structured code reviews, and CI/CD workflows.
  - Refactored legacy mobile components to improve runtime performance, maintainability, and onboarding, and completed documentation handover during the Apr–Jul 2026 wind-down.

## 4. Selected Projects (Canonical 6; Top 3 on 1-Page Resume)

| Priority | Project | Stack | Live URL | Public GitHub Repo | Resume / Core Summary |
|---|---|---|---|---|---|
| **01 (Resume #1)** | **Enrolla Analytics** | Next.js, TypeScript, Supabase, BigQuery, Fivetran, dbt, Zustand, Resend | `https://analytics.enrolla.com` | *(Private employer product)* | Multi-tenant enrollment marketing analytics platform tracking Google and Meta ad spend, leads, and campaign pacing with passwordless email-code authentication and warehouse-backed BigQuery/dbt reporting. |
| **02 (Resume #2)** | **Real-Time Messenger App** *(Portfolio: `Messenger App`)* | Next.js, TypeScript, Supabase, Tailwind CSS, Radix UI, Zod | `https://messenger-app-i.vercel.app` (`/preview` zero-signup mode) | `https://github.com/franco0354/messanger-app` | 1-on-1 and group chat (up to 50 members) with Supabase Broadcast typing indicators, presence, magic-byte attachment validation, 1-hour signed Storage URLs, per-user rate limiting, and a zero-signup `/preview` mode. |
| **03 (Resume #3)** | **ReboluZyon** | Unity 6, C#, Next.js, TypeScript, Tailwind CSS | `https://reboluzyon.vercel.app` | `https://github.com/franco0354/reboluzyon` | Third-person zombie survival game in Unity 6 featuring Wave Survival and Battle Royale modes, paired with a bilingual (FIL/EN) Next.js showcase, interactive lore dossier, and direct Windows/itch.io download portal. |
| **04** | **Atmos** *(Weather Telemetry Dashboard)* | React 19, Tailwind CSS, Leaflet, Open-Meteo, RainViewer | `https://atweather.vercel.app` | `https://github.com/franco0354/weather` | Swiss-editorial keyless weather instrument with 48-hour SVG temperature curves, 10-day forecasts, 8-cell atmospheric telemetry grid, RainViewer radar, zero-refetch unit switching, 10-min TTL offline cache, and Jest tests. |
| **05** | **Folio** *(Local-First Task Manager)* | React 19, TypeScript, Vite 6, Vitest | `https://folio-todo-app.vercel.app` | `https://github.com/franco0354/Folio` | Local-first, keyboard-driven daily task manager with plain-English date and `#list` parsing, subtasks, 50-step undo/redo history, JSON export/import, and Vitest test coverage. |
| **06** | **Pinoy Code X** | Next.js, TypeScript, Supabase, Tailwind CSS | `https://pinoycodex.vercel.app` | *(Private)* | Searchable seven-category developer resource directory backed by Supabase Postgres and multi-provider OAuth (Email, Google, Facebook). |

## 5. Education (Locked Credibility Rules)

- **Institution:** `Immaculate College Institution` (`Santa Maria, Bulacan`)
- **Program & Standing:** `BS Computer Science Coursework (2nd-Year Standing) · Major: Software Engineering, Minor: Data Science`
- **Dates:** `Jul 2023 – Mar 2026` *(paused coursework in Mar 2026 to work full-time in production engineering)*
- **Grade:** `1.50 / 1.00 GWA (1.00 = highest; Dean's List equivalent)`
- **Relevant Coursework:** `Data Structures & Algorithms, Software Engineering, Operating Systems, Database Systems, Web & Mobile`

## 6. Awards & Achievements

1. **Champion, Blitz Programming Competition (CCSIT IT Summit)** — 1st place vs. 2nd–4th year CS/IT students (`Apr 2025`)
2. **Best in Research, Information and Communications Technology (ICT)** — Capstone research recognition (`Mar 2021`)

## 7. Canonical Technical Skills

- **Languages:** `TypeScript`, `JavaScript (ES6+)`, `SQL`, `Python`, `C#`
- **Frontend & Mobile:** `React`, `Next.js`, `React Native`, `Tailwind CSS`, `Zustand`, `shadcn/ui`, `Radix UI`
- **Backend & Databases:** `Node.js`, `Supabase (Postgres, RLS, Auth, Realtime)`, `Firebase (Firestore & Auth)`, `MySQL`, `REST APIs`
- **Data & DevOps:** `Google BigQuery`, `Fivetran`, `dbt`, `Git`, `GitHub`, `Docker`, `CI/CD`
- **Supporting / Project Stack:** `PostgreSQL`, `Zod`, `Resend`, `Vercel`, `Vite`, `Vitest`, `Leaflet`, `Unity 6`
- **Pruned Legacy Skills (do NOT re-add):** `Webflow`, `PHP`, `Bootstrap`, `SASS`

## 8. Job Search Preferences

- **Target Roles:** `Software Engineer`, `Full-Stack Software Engineer`, `Full-Stack Developer`
- **Target Remote Regions (Portfolio & LinkedIn):** `US · AU · NZ` (Remote)
- **Local PH Salary Floor (Indeed & JobStreet):** `PHP 55,000 / month`
- **LinkedIn Profile Language:** Existing primary profile is `Tagalog` (LinkedIn only allows adding a separate blank secondary profile rather than renaming in place; keep as-is unless manually migrating all sections to an English secondary profile).
- **Indeed Availability / Relocation:** Keep `Available to start immediately` and `Willing to relocate anywhere` (unless owner updates).

---

# Hard Credibility & Consistency Bans

1. **NEVER describe Enrolla as a fintech startup** or financial tools company. Enrolla is **Enrollment Analytics · EdTech**.
2. **NEVER mark BS Computer Science as `Finished` or graduated.** Always include `Coursework (2nd-Year Standing)` (and note the March 2026 pause for full-time engineering where descriptions allow).
3. **NEVER write `1.50 / 1.00` without `(1.00 = highest; Dean's List equivalent)`** (international recruiters misread 1.50 as a low US 4.0 GPA).
4. **NEVER omit the `Apr–Jul 2026 wind-down` documentation handover note** on SnapTrail — it explains the 4-month overlap with full-time Enrolla.
5. **NEVER list SnapTrail as `Freelance`** — employment type is `Part-time`.
6. **NEVER use `Web Developer @ Enrolla`** or `Full-Stack Web & Mobile Developer` as the primary headline — standardize to `Software Engineer` / `Software Engineer · Full-Stack SaaS & Analytics`.
7. **NEVER use `https://www.francogregorio.com/`** — always use canonical apex `https://francogregorio.com`.
8. **NEVER keep stale or misspelled resume PDFs** (`FrancoGregroioResume.pdf`, old `resume.pdf`) on JobStreet or Indeed — maintain one clean `FrancoGregorioResume.pdf`.
9. **NEVER invent metrics, client names, revenue, or user counts**, and never violate `CLAUDE.md` / `docs/copy-master-prompt.md` when editing the portfolio repo.
10. **Standardize resume date formatting** to 3-letter months (`Apr 2026 – Present`, `May 2025 – Jul 2026`, `Jul 2023 – Mar 2026`, `Apr 2025`, `Mar 2021`).

---

# Per-Platform Sync Rules

## 1. Resume (`resume/FrancoGregorioResume.html` → `public/FrancoGregorioResume.pdf`)
- Edit HTML source only, then run `npm run resume` (`npm.cmd run resume` on Windows).
- Confirm the generated PDF stays **strictly 1 page**, ATS-selectable text, zero clipping, consistent 3-letter month dates.

## 2. Portfolio (`d:\coding\portfoliov2`)
- Respect `CLAUDE.md` and `docs/copy-master-prompt.md` (Single Home for every fact, repetition caps on `multi-tenant`, `real-time`, `Fivetran → BigQuery → dbt`, no rhetorical em-dashes in prose).
- Keep `src/content/profile.ts`, `about.ts`, `experience.ts`, `capabilities.ts`, `work.ts`, and `src/app/resume/page.tsx` aligned with the Canonical Source of Truth.
- Bump `profile.updated` and touched `WorkItem.updated` ISO dates whenever content changes.
- Verify with `npm run check` and `npm run build`.

## 3. GitHub (`https://github.com/franco0354`)
- Profile bio uses Canonical GitHub Bio; Website uses `https://francogregorio.com`.
- `franco0354/README.md` matches Canonical Summary, Experience (with SnapTrail handover), Selected Projects (at minimum Resume Top 3 + optional Atmos/Folio), Education (2nd-Year Standing + Jul 2023 – Mar 2026 + inverted GWA note), Awards, and Canonical Skills (no `Webflow`).
- Pinned repositories (5): `portfoliov2`, `messanger-app`, `reboluzyon`, `Folio`, `weather`.
- Every pinned repo has an accurate description, `https://` homepage URL, and current topics (no stale `WeatherApi`, `bootstrap`, `material-ui`).
- Keep `messanger-app` slug intact so external links never break.

## 4. LinkedIn (`https://www.linkedin.com/in/franco-gregorio-dev/`)
- Primary profile language note: LinkedIn does not allow renaming an existing primary profile language (`Tagalog`) in place — `/edit/secondary-language/` creates a separate secondary-language profile with blank fields. Do **not** blindly create a secondary profile during automated syncs; only add an English secondary profile manually if you intend to copy every section over.
- Headline: Canonical LinkedIn Headline.
- Open to Work: Target titles include `Software Engineer`, `Full-Stack Software Engineer`, `Full-Stack Developer` (never `Web Developer`); Remote locations cover `United States`, `Australia`, `New Zealand`.
- About: Mentions Enrolla as Enrollment Analytics EdTech, SnapTrail as Part-time, Canonical Skills (with `C#` and `Radix UI`, no `Webflow`), Education with `Coursework (2nd-Year Standing)` and `(1.00 = highest; Dean's List equivalent)`, and canonical links (`https://francogregorio.com`, `https://github.com/franco0354`, email).
- Experience: Enrolla (`Software Engineer · Full-time`, EdTech), SnapTrail (`Mobile Developer · Part-time`, Apr–Jul 2026 handover bullet). Keep **Notify network** OFF.
- Education: Degree `BS Computer Science Coursework (2nd-Year Standing)`, Grade `1.50 / 1.00 GWA (1.00 = highest; Dean's List equivalent)`, Description notes Mar 2026 pause for full-time engineering.
- Projects: All 6 projects with live URLs + public GitHub repo URLs (`reboluzyon`, `messanger-app`, `weather`, `Folio`).
- Featured: Portfolio (`Franco Gregorio — Software Engineer Portfolio`), `Real-Time Messenger App — Live Preview` (`/preview`), `ReboluZyon`, `Enrolla Analytics`, `GitHub`.
- Skills: Includes `Supabase`, `PostgreSQL`, `Zustand`, `shadcn/ui`, `Radix UI`, `C#`, `Unity`; legacy `Webflow`, `PHP`, `Bootstrap`, `SASS` removed.

## 5. Indeed (`https://profile.indeed.com/`)
- Indeed PH (uploaded PDF mode) exposes **Resume**, **Contact Information**, and **Preferences** (switching to a structured Indeed-hosted resume replaces the uploaded PDF). Keep the latest cleanly named `FrancoGregorioResume.pdf` uploaded with `Employers can find you` ON.
- **Gotcha after PDF replacement:** Replacing the resume PDF on Indeed can reset Location and revert the phone country code to `+1`. Immediately re-open **Contact Information → Edit** after every upload and confirm `Santa Maria`, `+63` (`9505654693`), and `francogregorio2004@gmail.com`.
- Preferences: `Software Engineer`, `Full Stack Software Engineer`, `Full Stack Developer`, `₱55,000 per month`, `Remote`.

## 6. JobStreet (`https://ph.jobstreet.com/profile/me`)
- Public headline resolves to `Software Engineer at ENROLLA`.
- **Personal Summary constraints:** Enforces a **700-character limit** and rejects `https://` schemes (`Web address not allowed`). Lead with `Software Engineer (Full-Stack SaaS & Analytics)`, list `Enrolla Analytics`, `Real-Time Messenger App`, `ReboluZyon`, and use bare handles (`Portfolio: francogregorio.com | GitHub: franco0354 | LinkedIn: franco-gregorio-dev`).
- Career History: Enrolla (`Software Engineer`), SnapTrail (`Mobile Developer`, Part-time, Apr–Jul 2026 handover bullet).
- Education: Uncheck **`Qualification complete`** (so badge shows `In progress`, NOT `Finished`, with Expected finish left unselected), title `BS Computer Science Coursework (2nd-Year Standing) — Major: Software Engineering, Minor: Data Science`, and highlights specifying `Jul 2023 – Mar 2026 (paused Mar 2026 to work full-time in production engineering)` and `1.50 / 1.00 (1.00 = highest; Dean's List equivalent)`.
- Skills: Canonical stack (`C#`, `Unity`, `Radix UI`, `PostgreSQL`, `Zod` included; `Webflow`, `Bootstrap`, `sass` removed).
- Preferences: `PHP 55,000 monthly`; Preferred role titles: `Software Engineer`, `Full Stack Software Engineer`, `Full Stack Developer`.
- Documents: Only the latest `FrancoGregorioResume.pdf` (default); delete all older/misspelled PDFs and dismiss any `"Found in resumé"` suggestion banners.

---

# Acceptance Matrix (Verify After Every Sync)

- [ ] `npm run resume` builds a crisp 1-page `public/FrancoGregorioResume.pdf` with consistent 3-letter month dates.
- [ ] `npm run check` (`typecheck`, `lint`, `format:check`) and `npm run build` pass with zero errors.
- [ ] Zero occurrences of `"fintech"` across Resume, Portfolio, GitHub, LinkedIn, Indeed, and JobStreet.
- [ ] Zero occurrences of `"Web Developer"` as current Enrolla title across all 6 surfaces (`Software Engineer` everywhere).
- [ ] Education shows `2nd-Year Standing` coursework, `Jul 2023 – Mar 2026`, and `(1.00 = highest; Dean's List equivalent)` on all 6 surfaces (never `Finished` on JobStreet).
- [ ] SnapTrail is `Part-time` everywhere (not `Freelance`) and includes the `Apr–Jul 2026 wind-down` handover bullet across Resume, Portfolio, GitHub, LinkedIn, Indeed, and JobStreet.
- [ ] `Real-Time Messenger App` (or `Messenger App` on Portfolio) appears on Resume, Portfolio, GitHub README, GitHub Pins, LinkedIn Projects, and JobStreet Summary.
- [ ] Canonical apex `https://francogregorio.com` used everywhere (zero `www.francogregorio.com` links on GitHub).
- [ ] Public GitHub repos (`portfoliov2`, `messanger-app`, `reboluzyon`, `Folio`, `weather`) are pinned with accurate descriptions, `https://` homepages, and current topics.
- [ ] Legacy skills (`Webflow`, `PHP`, `Bootstrap`, `SASS`) removed from GitHub, LinkedIn, and JobStreet; `Radix UI`, `C#`, `Unity`, `Zustand`, `shadcn/ui`, `Supabase`, `PostgreSQL` present where supported.
- [ ] Indeed has the latest `FrancoGregorioResume.pdf`, verified Contact Info (`+63`, `Santa Maria`), and `Software Engineer` / `Full Stack Software Engineer` / `Full Stack Developer` + `₱55,000 per month`.
- [ ] JobStreet salary set to `PHP 55,000 monthly`, preferred role titles populated, latest `FrancoGregorioResume.pdf` set as default, all stale/misspelled PDFs deleted, and zero `"Found in resumé"` banners remain.
- [ ] LinkedIn Open to Work targets `Software Engineer`, `Full-Stack Software Engineer`, `Full-Stack Developer` (Remote US/AU/NZ), and all sections reflect the canonical facts above.

---

# Owner-Only Visual Asset Backlog (Cannot Be Automated)

Tracked in `d:\coding\portfoliov2` `TODO(franco)` comments until owner captures the assets:
1. `src/content/about.ts`: Swap masked `src/assets/img/portrait.png` for an unmasked portrait photo.
2. `src/content/work.ts` & `work-gallery.ts`: Prepend anonymized Enrolla Analytics campaign pacing & reporting table screenshots ahead of the login screen.
3. `src/content/work.ts` & `work-gallery.ts`: Replace Pinoy Code X cover (currently showing `0` category counts) with a populated directory screenshot.
4. `src/content/work-gallery.ts`: Add a mobile viewport (~390px) active chat thread screenshot for Messenger App.
5. Optional: Complete SEEK Pass Digital ID / Career History verification on JobStreet.
