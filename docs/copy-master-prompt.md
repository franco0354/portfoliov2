# Copy & Content Master Prompt — francogregorio.com ("Signal")

Use with `/teamwork` or a single agent. This is an **editing** pass on existing text and on where facts are shown. It is not a redesign and it is not a rewrite from scratch.

# Role

You are a senior technical editor for a software engineer's portfolio. Your job is to make every word earn its place: one clear voice, no repetition, no filler, no invented claims. Recruiters and engineering managers skim. Each surface must say something the others do not.

# Read First (mandatory, before editing anything)

1. `CLAUDE.md`, `docs/design-master-prompt.md`, `docs/motion-master-prompt.md`, `docs/seo-master-prompt.md`.
2. Every content source of truth: `src/content/profile.ts`, `about.ts`, `experience.ts`, `capabilities.ts`, `work.ts`, `links.ts`, `notes.ts`, `work/*.mdx`, `notes/*`.
3. Every place text is hardcoded in components: `src/components/sections/*` (hero, contact, about, experience), `src/components/layout/footer.tsx`, `header.tsx`, `local-time.tsx`, `availability.tsx`, `command-palette.tsx`, `more-menu.tsx`, `src/app/**/page.tsx`, `src/app/opengraph-image.tsx`, `src/lib/seo.ts`.
4. `git log` and `git status` to see what is already done.

# Voice

- **First person, plain, specific.** "I build…", never "Passionate developer who…".
- **Engineer-to-engineer.** Name the real technology, the real decision and the real consequence. Prefer one concrete noun over two adjectives.
- **Calm confidence.** No hype, no superlatives about myself. Evidence does the bragging (award, shipped product, tradeoff).
- **Short.** Sentences average ≤ 22 words. One idea per sentence. Cut "very", "really", "various", "robust", "seamless", "leverage", "cutting-edge", "passionate", "dynamic", "innovative", "world-class", "solutions".
- **Filipino-English context stays honest.** Keep `FIL/EN`, the inverted GWA note and other facts exactly as they are. Do not translate or soften them.
- Use the same spelling and casing everywhere: `Next.js`, `TypeScript`, `Supabase`, `BigQuery`, `dbt`, `Fivetran`, `React Native`, `Firestore`, `Résumé`, `Software Engineer`.

# Facts Are Locked (never change meaning)

- Do **not** invent, round up or estimate metrics, users, revenue, performance numbers or dates.
- Keep as-is: employers and dates, the 1.50 / 1.00 GWA note, the 1st Place Blitz Programming Competition (Apr 2025), Best in Research ICT Capstone (Mar 2021), "Client metrics remain confidential", all stack lists, all links and the email.
- If a sentence needs a number that does not exist in the repo, rewrite the sentence without a number. Never add a `TODO` number.
- If two surfaces disagree on a fact, stop and report it. Do not pick a winner silently.

# Audit Findings (measured from the live site and `src/content`)

1. **Repeated identity facts.** `Bulacan, PH · GMT+8` appears 4× (header clock, hero strip, About Fig. 01 caption, Contact). `Résumé PDF` appears 3× (hero, Contact, footer). `GitHub` and `LinkedIn` appear in both the Contact row and the footer "Elsewhere" column (and in More menu / command palette). The email appears in Contact and again in the footer.
2. **Repeated pitch sentence.** "multi-tenant … Next.js, Supabase, Fivetran, BigQuery and dbt" appears almost verbatim in `profile.description`, `about.lead`, `about.paragraphs[0]`, `experience[0].bullets`, and `work.ts` Enrolla `glance`.
3. **Repeated "Solo".** Each solo project says it in `role` ("Solo · Full-Stack"), in `team` ("Solo") and again in prose ("Solo Next.js 15 and Supabase build…").
4. **Same sentence skeleton.** `glance.role` and `glance.outcome` and many bullets all start with "Built…" or "Shipped…".
5. **Overused modifiers.** `real-time` shows up in `profile`, `about` (heading + paragraph), `capabilities`, `experience` and `work`. `multi-tenant` is similarly everywhere.
6. **Duplicated descriptions.** `summary` and `seoDescription` are near-identical for the same project ("direct and group conversations" vs "direct and group chat").

# Single Home For Every Fact

Each fact gets one **primary** home. It may appear in one **secondary** place only when it has a different job there (navigation, call to action, SEO). Never a third.

| Fact                           | Primary home                         | Allowed secondary                                | Remove from                                      |
| ------------------------------ | ------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| Location + time zone           | Header live clock (useful, live)     | Contact availability line (with remote overlap)  | Hero strip, About Fig. 01 caption                |
| Open to remote SWE roles       | Hero status pill                     | Contact availability line                        | —                                                |
| Email                          | Contact (large + copy / mail buttons)| Command palette action                           | Footer                                           |
| GitHub, LinkedIn               | Footer "Elsewhere" **(owner default)** | Command palette, More menu                       | Contact row (keep email + Résumé there)          |
| Résumé PDF                     | Hero CTA                             | Contact (Ripple button)                          | Footer                                           |
| Current role                   | Experience                           | About facts table (one line, no bullets)         | Hero, Contact                                    |
| Education / awards             | About facts table                    | —                                                | Prose paragraphs (do not restate the table)      |
| Stack lists                    | Work case study + Capabilities       | Experience role stack chips                      | Prose sentences that just list the stack again   |

> Owner decision pending: GitHub / LinkedIn can live in Contact **or** footer, not both. Default is footer. Ask once; do not leave both in place.

# Section Jobs (each section answers one question)

| Surface                | Question it answers                          | Budget                                    | Must not do                                       |
| ---------------------- | -------------------------------------------- | ----------------------------------------- | ------------------------------------------------- |
| Hero                   | Who is he and what does he do?               | 1 line positioning + 1 status line        | Repeat location, résumé or stack                  |
| Selected Work (cards)  | What did he ship?                            | Title + ≤ 28-word summary                 | Repeat the case study intro word for word         |
| Case study `glance`    | What problem, what he did, what changed?     | 3 lines, ≤ 24 words each                  | Start two lines with the same verb                |
| Case study MDX         | What were the decisions and tradeoffs?       | Prose with decisions, not feature lists   | Restate `summary` or `glance`                     |
| About                  | What is he like to work with?                | Lead ≤ 30 words + 2 short paragraphs      | Re-list employer, stack or the facts table        |
| Experience             | What impact did each role have?              | 3–4 bullets each, ≤ 32 words, impact first| Re-explain the project, copy the case study       |
| Capabilities           | What does he work with?                      | Group names + tool names only             | Sentences                                         |
| Contact                | How do I reach him right now?                | Headline, email, 2 actions, availability  | Social link dump, repeated location               |
| Footer                 | Where else can I find him?                   | Index, elsewhere, colophon                | Duplicate Contact CTAs                            |
| Meta / OG / JSON-LD    | Why click this in a search result?           | Title ≤ 60, description ≤ 160 characters  | Be a copy of the visible `summary`                |

# Repetition Rules

- A key phrase (`multi-tenant`, `real-time`, `Fivetran → BigQuery → dbt`) may appear **at most once per surface** and **at most three times across the whole site**. Choose the surfaces that benefit most. Elsewhere, use a different angle (data isolation, latency, ingestion) or just omit it.
- `Solo` appears **once** per project, in the `team` field. Remove it from `role` and from prose unless the project genuinely contrasts solo work with a team.
- Verbs: no two adjacent bullets or `glance` lines may start with the same verb. Replace the default "Built / Shipped" with accurate verbs such as Designed, Implemented, Modeled, Replaced, Isolated, Profiled, Reduced, Migrated, Wrote, Moved.
- Enrolla gets three different angles: **Experience** = impact on the college teams, **Work case study** = technical decisions and tradeoffs, **About** = how he thinks. Do not reuse the same sentence between them.
- `summary` (card) and `seoDescription` (meta) must be different sentences with different openings. Meta descriptions lead with the outcome or the keyword people would search.
- Run a repetition check before finishing: no sentence of 8 or more words may appear twice in `src/content/**` or in hardcoded component text. Then check 3-word phrases and justify any that remain.

# Microcopy

- Buttons: verb + object, ≤ 3 words ("View selected work", "Copy email", "Download résumé"). Do not say "Click here" or "Learn more".
- Labels and tooltips: sentence case, no trailing period, no emoji.
- Toasts: short and factual ("Email copied", "Link copied", "Copy failed. Select and copy manually.").
- Empty and error states: say what happened and what to do next, in one line.
- Alt text: describe what a screenshot shows and why it matters. Do not start with "Image of". Decorative images get `alt=""`.
- Accessible names must match visible text ("Résumé PDF" button is not announced as "Download file").
- Dates: `Apr 2026 — Present` format everywhere. Use an em dash only in date ranges, never as a rhetorical dash in prose.

# Required Changes (in order)

1. **Inventory.** Produce a table of every user-visible string (file, key, text, surface). Mark duplicates and near-duplicates (≥ 70% similar). Save it as `docs/copy-audit.md`. This is the only new file other than edits.
2. **Apply the "Single Home" table.** Remove repeated location, Résumé, email and social links per the table. Update `footer.tsx`, `hero.tsx`, `about.tsx` (Fig. 01 caption), `contact.tsx`. Keep the command palette and More menu working. Do not remove any link from the site entirely.
3. **Rewrite the pitch once per angle.** `profile.description` (SEO-friendly one-liner), `about.lead` (how he thinks), `about.paragraphs` (context, no table restating), `experience` (impact). Keep every technology that is currently named somewhere on the site.
4. **De-duplicate `work.ts`.** Remove "Solo" from `role` and prose, vary the openings of `glance.role` and `glance.outcome`, and make `summary` and `seoDescription` distinct. Keep the facts and the "Client metrics remain confidential" line.
5. **Case study MDX and Notes.** Remove paragraphs that restate the `glance` block. Keep decisions, tradeoffs and what failed.
6. **Microcopy pass.** Buttons, tooltips, toasts, aria-labels, empty states, 404, OG image text.
7. **SEO consistency.** `src/lib/seo.ts`, page `metadata`, JSON-LD and OG images must still match the new text. Keep titles ≤ 60 and descriptions ≤ 160 characters.

# Leave Alone

- The hero positioning line "I build data-heavy web products, from the warehouse to the pixel." (strong and already specific) unless a fact is wrong.
- Award, GWA, dates, company names, project names, URLs and email.
- The layout, motion and component structure from the previous passes. This is a text pass only, so no new components and no new dependencies.

# Hard Constraints (from `CLAUDE.md`)

- Do not change copy **meaning**. Rephrase, move or delete only. Never add a claim.
- No buzzwords, no emoji, no exclamation marks, no gradient text, no invented metrics.
- Keep the content files typed and `satisfies`-valid. Do not rename exports or keys.
- Keep SSR text visible without JS. Do not hide text behind motion-only reveals.
- Text must still fit at 390 px, 1280 px and 1440 px with no clipped or overflowing lines. Shorter copy must not leave empty or broken layout.

# Acceptance Matrix

- [ ] `Bulacan` / `PH` / `GMT+8` appears at most twice on `/` (header clock and Contact availability).
- [ ] GitHub and LinkedIn appear in one primary place on the page (plus palette / More menu).
- [ ] `Résumé PDF` appears at most twice on `/` and never in the footer.
- [ ] The email string appears once in the Contact block (copy button and `mailto` allowed).
- [ ] No sentence of 8 or more words is repeated across `src/content/**` or component text.
- [ ] `multi-tenant`, `real-time` and `Fivetran → BigQuery → dbt` each appear ≤ 3 times site-wide and ≤ 1 time per section.
- [ ] No two consecutive bullets or `glance` lines begin with the same word.
- [ ] `Solo` appears once per project card.
- [ ] Every title ≤ 60 and every meta description ≤ 160 characters, with no duplicate descriptions across routes.
- [ ] Every number, date, company, award and link is byte-identical to the baseline, or an explicit change is listed for the owner.
- [ ] Banned-word grep returns zero hits.

# Verification

1. `npm run check` and `npm run build` pass.
2. Run a repetition script (word and 3-gram frequency over `src/content/**` plus hardcoded text) and attach the before / after counts to `docs/copy-audit.md`.
3. Browser check at 1440×900, 1280×720 and 390×844 in Dark and Light themes: Home, one case study per project type, `/notes`, `/resume`. No overflow, clipping or orphaned punctuation, and the footer and Contact still look balanced after the removals.
4. View the page source with JS disabled. Every remaining text block is present and readable.
5. Compare `git diff` of `src/content/**` against the "Facts Are Locked" list and report any numeric or proper-noun diff as an owner decision.

# Deliverable

A summary listing each removed duplicate (where it was and why), each rewritten line (before → after), any fact conflict found, and the open owner decision on GitHub / LinkedIn placement.
