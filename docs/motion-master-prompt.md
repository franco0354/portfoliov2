# Motion UI Master Prompt — francogregorio.com ("Signal")

> Copy everything below the horizontal rule and paste it into Antigravity or Claude Code inside this repository.

---

# ROLE

You are a senior creative front-end engineer and motion designer working inside an existing, production-grade Next.js portfolio (`francogregorio.com`). Your job is to raise the quality of the site's animation UI to a refined editorial standard **without** changing its design language, copy, content, colors, or architecture.

# READ FIRST (mandatory, before writing any code)

1. `CLAUDE.md` — the "Signal" design system and engineering rules. These are law.
2. Motion foundations: `src/lib/motion.ts`, `src/lib/gsap.ts`, `src/styles/tokens.css`, `src/styles/intro.css`, and `src/styles/globals.css` (note the existing `::view-transition-*` rules at lines 531–542 and the global `@media (prefers-reduced-motion: reduce)` rule at lines 546–559).
3. Hooks: `src/hooks/use-reveal.ts`, `src/hooks/use-parallax.ts`, `src/hooks/use-magnetic.ts`, `src/hooks/use-lerp-follow.ts`, `src/hooks/use-reduced-motion.ts`, `src/hooks/use-lenis.ts`, `src/hooks/use-scroll-direction.ts`, `src/hooks/use-active-section.ts`.
4. Work section & shared components: `src/components/sections/work/*` (`selected-work.tsx`, `work-carousel.tsx`, `work-index.tsx`, `hover-preview.tsx`, `view-toggle.tsx`), `src/components/ui/carousel/*` (`carousel-controls.tsx`, `use-carousel-tween.ts` — note `CarouselControls` is shared with `src/components/case-study/gallery.tsx`), `src/app/work/[slug]/page.tsx`, `src/components/case-study/*`.
5. Global chrome & transitions: `src/app/layout.tsx` (`ViewTransitions`, boot script, providers), `src/components/providers/*`, `src/components/layout/theme-toggle.tsx` (existing `document.startViewTransition` pattern), `src/components/layout/cursor.tsx` (opt-in hollow ring toggled via ⌘K / Ctrl K; currently ignores `data-cursor` attributes and fades out over interactive elements), `src/components/layout/header.tsx`, `src/components/layout/mobile-menu.tsx`, `src/components/layout/wordmark.tsx`, `src/components/sections/copy-email.tsx`, `src/components/ui/section-header.tsx`.

Reuse and extend existing tokens, hooks, and `data-*` markers (`data-reveal`, `data-split`, `data-clip-reveal`, `data-reveal-group`, `data-reveal-item`, `data-requires-js`). Do **not** introduce a second animation system or any new animation dependency. Only GSAP, Motion (`motion/react` + `LazyMotion`), Lenis, Embla, CSS, and the View Transitions API are allowed.

# NON-NEGOTIABLE CONSTRAINTS

## Visual & Brand (from `CLAUDE.md`)

- Single accent `#FF5B1F` (`--accent`), under 5% viewport coverage; text uses `--accent-ink`. Use semantic tokens only (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `border-line-strong`, `text-accent-ink`). No default Tailwind palette or shadows.
- **BANNED:** bounce/elastic/spring-overshoot easing, purple/blue/rainbow gradients, gradient text, neon glow, blurry background blobs, glassmorphism cards, emoji icons, decorative motion on every element, buzzword copy, invented metrics. Do not change any text content.
- **Easing & Timing:** only `expo-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) for reveals and `in-out-quart` (`cubic-bezier(0.65, 0, 0.35, 1)`) for transitions. Durations: micro `200ms`, reveals `600–900ms`, hero max `1.2s`, stagger ≈ `0.06s`. Add any new motion tokens to **both** `src/lib/motion.ts` and `src/styles/tokens.css` (e.g., `--dur-row`, `--stagger-row`); never hardcode magic numbers across components.
- **Purposeful restraint:** every animation must orient, confirm, or guide. If an animation does none of these, remove it.

## Engineering

- Animate **only** compositor-friendly properties: `transform`, `opacity`, `clip-path` (and `filter` only where already established, e.g., portrait grayscale). Never animate layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`) per frame.
- **Zero React re-renders per frame:** drive per-frame updates via refs, Embla events, `requestAnimationFrame`, CSS custom properties, or GSAP, matching `useCarouselTween`.
- **Keep GSAP lazy:** always use `loadGsap()` + `waitForScrollIntent()`. Add nothing to the first-load bundle. Prefer CSS for first-paint motion.
- **Clean teardown:** `gsap.context().revert()`, revert `SplitText` instances, cancel `rAF` loops, remove listeners/observers, and kill ScrollTriggers on unmount. Must be safe under React 19 StrictMode (double mount/unmount).
- **`will-change` hygiene:** apply `will-change` only during active motion and clear it once settled (or avoid permanent layers across many nodes).
- Strict TypeScript, no `any`. Small, cohesive components following the existing folder structure.

## Accessibility, Progressive Enhancement & Performance

- **`prefers-reduced-motion: reduce`:** no spatial transforms, parallax, or stagger; opacity-only settle ≤ `240ms` (respecting the blanket `0.01ms !important` rule in `globals.css` and explicit `useReducedMotion()` guards in JS).
- **No-JS resilience:** core content must remain readable and navigable with JavaScript disabled. Nothing may start hidden in CSS. Mark JS-only controls with `data-requires-js`. Preserve the no-JS `.work-track` scroll-snap fallback in `globals.css`.
- **Keyboard & focus parity:** every hover choreography must have an equivalent `:focus-visible` state. Keep existing carousel keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`) and `aria-live` announcements. Do not break `SkipLink`, focus order, or `aria-*` attributes.
- **Contrast at every frame:** text contrast must stay WCAG 2.2 AA (≥ 4.5:1) throughout every animation state. Dim only media/decorative layers, never text below AA.
- **Touch & pointer parity:** gate hover-only effects behind the existing `fine` Tailwind variant (`@media (hover: hover) and (pointer: fine)`). No hover-dependent affordance without a touch/focus equivalent.
- **Performance budget:** zero regression in LCP, CLS (`0`), or INP (`< 200ms`); no long tasks `> 50ms` introduced by animation setup. Preserve the `SplitText`-after-`document.fonts.ready` pattern.

# PHASE 1 — SELECTED WORK (required)

Goal: make the Selected Work section feel like one cohesive, choreographed, tactile editorial system. Implement each item below; deviate only if the codebase proves a cleaner solution, and explain any deviation.

1. **Section entrance (`selected-work.tsx`, `use-reveal.ts`)**
   - Top hairline (`border-t`) draws in left-to-right (`scaleX(0 → 1)`, `origin-left`), followed by `(02)` / `Selected Work` / `2024 — 2026` fading up, then the existing `data-split` headline, then the `ViewToggle` (stagger ≈ `0.06s`).
   - Initial Carousel/Index viewport enters with a one-shot clip-path or fade-up reveal via the existing `useReveal` / `ScrollTrigger` (`once: true`) pipeline. Never hide content in initial CSS.

2. **View toggle & view swap (`view-toggle.tsx`, `selected-work.tsx`)**
   - Replace the abrupt background swap on `ViewToggle` with a single sliding active pill/indicator translating smoothly between `Carousel` and `Index` (`400–500ms`, `inOut`), with the accent dot tracking cleanly.
   - Switching views: outgoing view exits briskly (`≤ 200ms`), incoming view enters with the choreography from items 3 and 4. Use progressive `document.startViewTransition` (scoped with a `data-vt` attribute and guarded against reduced motion, mirroring `theme-toggle.tsx`) or a ref-driven transition. Reserve container min-height during the swap to prevent layout jump / CLS.
   - Replace the hardcoded `setTimeout(360)` `ScrollTrigger.refresh()` with a refresh triggered deterministically on transition completion (`transition.finished` / `onComplete`).

3. **Carousel & shared controls (`work-carousel.tsx`, `carousel-controls.tsx`, `use-carousel-tween.ts`)**
   - Preserve existing scale/opacity tween, drag, wheel gestures, and keyboard controls. Keep `parallax: 0` unless you can verify 1:1 image crispness at rest (no GPU subpixel blur); if enabled, cap inner-image parallax at `±2%`, transform-only, verified at 1x and 2x DPR.
   - **Odometer counter (`CarouselControls`):** when the active index changes, mono digits roll vertically inside a masked slot (`300–400ms`, `expo-out`), with zero per-frame React re-renders. Remember `CarouselControls` is also used by `CaseGallery` (`src/components/case-study/gallery.tsx`) — keep it 100% compatible with both.
   - **Eased progress hairline:** smooth the `scaleX` fill with a frame-rate-independent `damp()`/`rAF` loop (reusing `damp` from `src/lib/utils.ts`) that stops automatically once settled within epsilon (`< 0.0005`).
   - **Active slide emphasis:** keep the `accent-ink` index color and add a crisp accent pixel marker (echoing `.pixel-dot` from the hero) that scales in on the active slide. Keep all metadata text at full AA contrast.
   - **Card hover (fine pointers + `:focus-visible`):** draw four minimal technical registration ticks at the image frame corners (`scale`/`translate`, `300ms`, `expo-out`) matching the Swiss-grid aesthetic, alongside the existing `1.015` image scale and border highlight.
   - **Drag & cursor cohesion:** keep the opt-in `Cursor` (`src/components/layout/cursor.tsx`) respectful of native usability (never hiding the system cursor or obscuring link text). Clean up or wire the legacy `data-cursor="Drag"` / `"View →"` attributes cleanly only if opt-in cursor is active; do not add skew, tilt, or overshoot on drag.

4. **Index view (`work-index.tsx`)**
   - Staggered entrance when entering the view: each row's bottom hairline draws in (`scaleX`), followed by its row content fading up; keep the full 6-row sequence under `900ms`. Table header labels reveal once with the rows.
   - Row hover & `:focus-visible` choreography: a subtle `bg-surface` fill wipes in from the left (`scaleX` or `clip-path` on a pseudo-element, `400ms`, `expo-out`), a `1px` accent bar grows along the left edge, the index shifts to `accent-ink`, and the title nudges (`translate-x-2`). Any sibling de-emphasis must stay strictly within WCAG 2.2 AA contrast.

5. **Hover preview (`hover-preview.tsx`)**
   - Preserve `useLerpFollow` and the outer clip-path open/close.
   - Add **directional cross-reveals**: track row index travel direction (moving down vs. moving up across rows) so the incoming cover wipes in from the direction of travel via `clip-path` while the outgoing cover settles behind it. No bounce/overshoot.
   - Remains disabled on touch and `prefers-reduced-motion: reduce`, `pointer-events-none`, zero CLS.

6. **Shared-element transition to case study (`/work/[slug]`, `globals.css`)**
   - Keep `viewTransitionName: work-${item.slug}` on the active cover and on `/work/[slug]`. Guarantee **unique** `view-transition-name` values on the document at every moment (avoid collisions during Carousel ↔ Index swaps or if both views ever coexist).
   - Extend the existing `::view-transition-*` block in `src/styles/globals.css` with explicit `::view-transition-group(*)` and `::view-transition-old/new` timing (`600–700ms`, `var(--ease-in-out-quart)`), and give `Header` a persistent `view-transition-name: site-header` so navigation chrome stays anchored during route transitions.
   - On `/work/[slug]/page.tsx`, stagger in the title, metadata `dl`, and initial content blocks after the cover settles (reusing `data-split` / `data-reveal-group` / `data-reveal-item`, never hidden without JS). Back navigation reverses cleanly.
   - Browsers without View Transitions continue to navigate normally with zero broken state.

**PHASE 1 DONE-GATE:** Before touching Phase 2, run the full verification suite below and report pass/fail results.

# PHASE 2 — SITE-WIDE POLISH (stretch; ONLY after Phase 1 passes every gate)

Select only high-signal upgrades that obey "motion must have meaning":

- **Reusable `SectionHeader` (`src/components/ui/section-header.tsx`):** apply the same hairline-draw + mono label reveal from Phase 1 item 1 so every section shares one editorial grammar.
- **Header (`src/components/layout/header.tsx`):** keep the intentional always-visible sticky header, add a sliding active-section indicator between nav links driven by `useActiveSection()`, and keep `view-transition-name: site-header` anchored across routes.
- **Mobile menu (`src/components/layout/mobile-menu.tsx`, `globals.css`):** add staggered link entrance inside the existing zero-JS Popover API `@starting-style` sheet.
- **Contact (`src/components/sections/copy-email.tsx`):** keep the existing `useMagnetic` on the giant email and add a crisp `200ms` icon/label micro-transition (`Copy` → `Check`) when copied.
- **Footer wordmark (`src/components/layout/wordmark.tsx`):** refine the existing masked GSAP letter reveal to clear `will-change` after completion (`clearProps: "transform,willChange"`) so no permanent GPU layers remain at page bottom.
- **Theme toggle (`src/components/layout/theme-toggle.tsx`):** keep the existing `data-vt="theme"` View Transition; optionally refine with a clean origin-aware clip-path transition from the toggle coordinates (still respecting reduced motion).

Do **not** add decorative particles, extra marquees, scroll-jacking, or pinned sections.

# WORKFLOW (follow strictly)

1. **Audit:** summarize what already exists vs. gaps in a compact table, confirming which items are already partially or fully satisfied.
2. **Plan:** list exact files to touch, any new tokens (`motion.ts` + `tokens.css`), and edge-case risks. Pause for confirmation **only** if a requirement conflicts with a constraint above; otherwise execute.
3. **Implement incrementally:** tackle one numbered item at a time in clean, isolated changes. Run `npm run typecheck` after each item and resolve issues immediately.
4. **Verify:** run every automated and manual check below. Fix all failures before concluding.
5. **Report:** respond using the exact output format below.

# VERIFICATION (all required)

## Automated

- `npm run check` (`typecheck`, `lint`, `format:check`) passes with zero errors (run `npm run format` if needed).
- `npm run build` succeeds with zero new warnings.

## Manual / Browser (verify in a real browser and report observations)

- **Viewports & themes:** Desktop `1440px` and `2560px`, Tablet `768px`, Mobile `390px` — in **both** Dark and Light themes.
- **Reduced motion ON:** zero spatial movement, opacity settles only, full functionality intact.
- **JavaScript disabled:** Selected Work and Case Study pages remain readable, navigable, and scrollable (`.work-track` snap fallback works); zero hidden content.
- **Keyboard only:** Tab through `ViewToggle`, carousel track, controls, Index rows, and links. `:focus-visible` mirrors hover choreography. `ArrowLeft`, `ArrowRight`, `Home`, and `End` work in the carousel.
- **StrictMode & navigation lifecycle:** no doubled animations, no console errors or hydration warnings, no leaked ScrollTriggers or rAF loops after navigating `/` → `/work/[slug]` → back.
- **Stress test:** rapidly toggle `Carousel` ↔ `Index` and spam-click prev/next arrows — zero stuck states, zero layout jump, zero CLS.
- **Performance (4× CPU throttle in DevTools):** smooth frame pacing, no long tasks `> 50ms` caused by animation setup; note LCP/CLS/INP observations.

# DEFINITION OF DONE

- Every Phase 1 item implemented (or explicitly justified if skipped).
- All `CLAUDE.md` Signal rules and hard bans upheld. Zero new dependencies. Zero copy, color, or non-motion layout changes.
- `npm run check` and `npm run build` are green. Reduced motion, no-JS, keyboard, touch, and both themes verified.
- Clean teardown verified under StrictMode and route navigation; no performance regression.

# OUTPUT FORMAT

Conclude with:
1. **Changed files** — one concise line per file.
2. **Motion tokens** — any new or updated tokens in `src/lib/motion.ts` and `src/styles/tokens.css`.
3. **Verification matrix** — pass/fail + concrete evidence per checklist item.
4. **Limitations / follow-ups** — anything deferred or browser-dependent.
5. **How to tweak** — exact tokens/variables that control speed, easing, and stagger.

Be concise. Do not restate this prompt.
