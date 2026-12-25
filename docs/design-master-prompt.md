# Design & Scale Master Prompt — francogregorio.com ("Signal")

> Copy everything below the horizontal rule and paste it into Antigravity or Claude Code inside this repository.

---

# Role

You are a senior product designer–engineer working in an existing Next.js 15 + Tailwind CSS 4 portfolio (`francogregorio.com`). The visual language ("Signal": editorial Swiss grid, dark default, single `#FF5B1F` accent, hairlines, mono metadata) is strong and must be preserved. Your job is **not** a redesign. Your job is to fix scale and density so no single element overwhelms the viewport — especially on laptop-height screens (≤ 800px tall, e.g., `1280×720` and `1366×768`) — while keeping the confident editorial presence on large desktops.

# Read First (mandatory, before writing any code)

1. `CLAUDE.md` — the "Signal" design system rules and hard bans. These are law.
2. Styles & tokens: `src/styles/tokens.css`, `src/styles/globals.css` (`@theme` type scale), `src/styles/intro.css`.
3. Sections & shared UI: `src/components/sections/{hero,about,experience,capabilities,contact}.tsx`, `src/components/sections/work/work-carousel.tsx`, `src/components/ui/section-header.tsx`, `src/content/about.ts`.

# Audit Findings (measured in headless Chromium)

1. **Hero headline (`--text-display`):** `clamp(3rem, 9vw, 9rem)` depends only on viewport width and ignores height. At `1280×720` (`442.8px` tall, `61.5%` VH) and `1366×768` (`472.1px` tall, `61.5%` VH), the bottom metadata strip (`<dl>`) overflows the first fold (`heroMetaBottom = 748.5px` @ `1280×720`, `777.9px` @ `1366×768`).
2. **Work carousel card (`work-carousel.tsx`):** Slide width `lg:w-[min(66vw,960px)]` with a `16:10` cover image produces a `719.5px` tall card at `1280×720` (`99.9%` VH; image `526.7px` / `73.2%` VH) and `756px` at `1366×768` (`98.4%` VH), pushing stack metadata and links off the screen.
3. **About portrait (`about.tsx`, `portrait.png`):** `src/assets/img/portrait.png` (`953×960`, opaque bounds `x=192..877`, `y=190..959`) has ~20% empty transparent canvas above the head, and `aspect-[4/5]` + `object-contain object-bottom px-3 pt-6` compounds this into ~40% empty headroom. Meanwhile `<figure>` stretches to the bio column height (`784.3px` / `108.9%` VH at `1280×720`, `793.9px` / `88.2%` VH at `1440×900`).
4. **Section headlines (`--text-h2`) & header gaps:** Every section `h2` scales up to `5.5rem` (`74–88px` on laptop/desktop) and sits between `lg:mt-20` top and bottom gaps. At `1280×720`, the About `h2` wraps to 3 lines (`211.1px`, `29.3%` VH).
5. **Section rhythm (`--section-y`):** `clamp(96px, 12vw, 208px)` plus `lg:mt-20` spacers stretches total homepage height to `7,423px` at `1440×900` (`7,815px` at `1920×1080`, `8,099px` at `390×844`).
6. **Mobile hero (`390×844`):** `min-h-[100svh]` + `content-end` leaves ~`234px` of empty space below the header above `#hero-title`.
7. **Hero line 4 vs `SCROLL` cue:** At `1280–1440px`, the `.pixel-dot` at the end of line 4 sits only `29–37px` from the vertical `SCROLL` cue.

# Required Changes (in order)

## 1. Height-aware hero display size (`src/styles/globals.css`, `src/components/sections/hero.tsx`)
- Update `--text-display` in `src/styles/globals.css` so it scales with both width and height:
  `--text-display: clamp(3rem, min(9vw, 14.5svh), 9rem);`
- Slightly tighten vertical padding inside the hero inner container (`pt-8 pb-8 lg:pt-10 lg:pb-10` instead of `pt-12 pb-8 lg:pb-12`) so the metadata `<dl>` sits comfortably inside `1280×720` and `1366×768` with margin to spare, while keeping `1440×900` (`129.6px`) and `1920×1080` (`144px`) identical.
- Keep `line-height: 0.95`, `letter-spacing: -0.035em`, the 4-line stepped layout, and the serif `pixel` + `.pixel-dot`.

## 2. Quieter section headlines & tighter header spacing (`src/styles/globals.css`, `src/components/ui/section-header.tsx`, section wrappers)
- Reduce `--text-h2` max by ~18%:
  `--text-h2: clamp(2.25rem, 1.5rem + 2.9vw, 4.5rem);`
  Keep `line-height: 0.95` and `letter-spacing: -0.035em`.
- In `src/components/ui/section-header.tsx`, tighten the title top spacing (`mt-10 grid-layout sm:mt-12 lg:mt-14`).
- In `about.tsx`, `experience.tsx`, `capabilities.tsx`, `contact.tsx` (and `src/app/notes/page.tsx` for parity), tighten the title→content gap (`mt-10 ... sm:mt-12 lg:mt-14`).

## 3. Tighter section rhythm (`src/styles/tokens.css`)
- Update `--section-y: clamp(80px, 9vw, 160px);` (down from `clamp(96px, 12vw, 208px)`).
- Target: total document height drops ~10–15% on desktop without crowding any section.

## 4. Height-capped carousel cards (`src/components/sections/work/work-carousel.tsx`)
- Cap desktop slide width by viewport height so image + title + summary + stack + links fit inside one laptop screen:
  `lg:w-[min(66vw,960px,max(480px,calc((100svh-300px)*1.6)))]`
- Keep `w-[88vw]` mobile / `sm:w-[80vw]` tablet, and update `<Image sizes>` to `"(max-width: 640px) 88vw, (max-width: 1024px) 80vw, min(66vw, 960px)"`.
- Do not alter Embla options, `gridAlign`, drag handling, corner registration marks, `useCarouselTween`, or ARIA attributes.

## 5. Re-frame the About portrait (`src/components/sections/about.tsx`, `src/assets/img/portrait.png`)
- Trim dead transparent margin from `portrait.png` (keeping every opaque pixel untouched, centered horizontally with ~8% top headroom) **or** swap to an unmasked portrait in `src/content/about.ts` when provided.
- Change the portrait container from `aspect-[4/5]` to `aspect-square`, remove `px-3 pt-6`, and use `object-cover object-[50%_15%] origin-bottom` so the subject fills the frame cleanly.
- Prevent grid row stretch and orphan column whitespace: add `self-start lg:sticky lg:top-[calc(var(--header-h)+2rem)]` to `<figure>`.
- Keep grayscale→color hover, `.portrait-backdrop` dot grid, hairline border, and `Fig. 01` caption.

## 6. Mobile hero balance (`src/components/sections/hero.tsx`)
- Cap hero height below `sm` so empty top space shrinks while keeping CTAs, metadata, and the next section's opener unclipped at `390×844` and `360×740`:
  `min-h-[min(100svh,48.5rem)] sm:min-h-[min(100svh,46rem)] lg:min-h-[100svh]`.

## 7. Hero line 4 vs `SCROLL` cue (`src/components/sections/hero.tsx`)
- Ensure ≥ 64px horizontal clearance between `.pixel-dot` and the vertical `SCROLL` cue at `1280–1536px` by adjusting line 4 offset (`lg:[--o:5]`) and/or showing the cue at `xl`/`2xl` (`hidden 2xl:flex`).

## Leave Alone (already well balanced)
Experience timeline, Capabilities grid, Contact email (container-query sized), Footer wordmark, Header, colors, fonts, and motion tokens.

# Hard Constraints (from `CLAUDE.md`)

- No new colors, gradients, glows, glassmorphism, shadows, pills, emojis, or default Tailwind palette.
- Keep accent `#FF5B1F` under 5% viewport coverage and use semantic tokens only.
- Preserve progressive enhancement (`data-requires-js`), `prefers-reduced-motion` behavior, View Transitions, and all ARIA/keyboard interactions. No `any` types.
- Do not rewrite copy unless explicitly permitted.

# Acceptance Matrix (verify in a real browser)

| Viewport | Must pass |
|----------|-----------|
| `1920×1080` | Hero sizing identical (`144px`); `h2`s slightly calmer (`72px`); no regressions. |
| `1440×900` | Hero sizing identical (`129.6px`); carousel card ≤ ~90% VH; portrait fills its square frame cleanly; generous cue clearance. |
| `1366×768` | Hero metadata `<dl>` 100% visible above the fold; active carousel card + links fit cleanly on one screen. |
| `1280×720` | Hero metadata `<dl>` 100% visible above the fold; active carousel card + links fit cleanly on one screen; About portrait `<figure>` ≤ viewport height; `h2` ≤ 2 lines. |
| `768×1024` | Stepped hero intact; zero horizontal overflow. |
| `390×844`, `360×740` | Hero CTAs + metadata above the fold with much less empty top space; zero horizontal overflow. |
| Light theme (`1440×900`) & Reduced motion | No visual contrast or animation regressions. |

# Verification

- Run `npm run check` (`typecheck`, `lint`, `format:check`) and `npm run build` (`npm.cmd run check` / `npm.cmd run build` on Windows PowerShell with restricted script policy).
- Capture before/after screenshots and DOM metrics across the acceptance matrix and report changed files, before/after heights, and total document height.
