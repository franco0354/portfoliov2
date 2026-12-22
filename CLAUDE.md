# Portfolio Design System & Engineering Rules ("Signal")

This repository hosts **francogregorio.com**, built in an editorial Swiss-grid engineering style. Follow these rules on every future edit.

## 1. Visual Direction
- **Theme:** Dark default (`#0B0B0C` bg, `#131315` surface, `#EDEDEC` fg, `#8A8A8E` muted) + Light mode (`#F4F3EF` bg, `#EAE8E2` surface, `#111111` fg, `#66666B` muted).
- **Single accent:** `#FF5B1F` (`--accent`) for fills, dots and indicators; `#B8400E` (`--accent-ink`) for text in light mode so contrast stays WCAG 2.2 AA (≥ 4.5:1). Keep accent coverage under 5% of the viewport.
- **No default Tailwind colors, shadows, or pills:** `src/styles/globals.css` resets Tailwind's color, shadow and radius palettes intentionally. Use semantic tokens (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `text-accent-ink`).
- **Grid & rhythm:** 4 / 8 / 12-column CSS grid (`.container-x`, `.grid-layout`), hairline `1px` dividers, monospace metadata (`.label-mono` with `tabular-nums`), generous section rhythm (`--section-y`).

## 2. Hard Bans
- No purple/blue/rainbow gradients, gradient headline text, neon glows, blurry background blobs, or glassmorphism cards.
- No emojis as UI icons, no skill progress bars/percentages, no stock laptop imagery, no invented metrics or fake testimonials.
- No buzzwords (`passionate`, `innovative`, `cutting-edge`, `seamless`, `leverage`, `unleash`).
- No bounce/elastic animations or decorative motion on every element.

## 3. Typography
- Self-hosted via `next/font/local` in `src/assets/fonts`:
  - **Display:** General Sans (500/600, tight tracking `-0.035em`, display line-height `0.95`)
  - **Body:** Geist (`max-w-[65ch]`, line-height `1.6`)
  - **Mono:** Geist Mono (labels, indices, clock, metadata)
  - **Accent serif:** Instrument Serif italic (1–2 display words max)

## 4. Motion Architecture
- Tokens live in `src/lib/motion.ts` and `src/styles/tokens.css`:
  - Reveals: `cubic-bezier(0.22, 1, 0.36, 1)` (`expo-out`), `600–900ms`
  - Transitions: `cubic-bezier(0.65, 0, 0.35, 1)`, `200ms` micro, `1.2s` max hero
- **CSS owns first-paint motion** (preloader, hero lines, marquee, native `<details>` expand).
- **GSAP + ScrollTrigger + SplitText** load lazily via `loadGsap()` + `waitForScrollIntent()` so scroll reveals never block initial mobile load.
- **Lenis** (`lerp: 0.1`) handles smooth scroll and is disabled under `prefers-reduced-motion`.
- **Progressive enhancement:** core content must remain readable and navigable with JavaScript disabled; mark JS-only controls with `data-requires-js`.

## 5. Folder Structure & Quality Gate
- `src/app`: routes, metadata, MDX case study route (`/work/[slug]`), dynamic OG images, `sitemap.ts`, `robots.ts`, `not-found.tsx`.
- `src/components/{layout,providers,sections,case-study,ui}`: small, strictly typed components (no `any`).
- `src/content`: typed data modules and `/content/work/*.mdx` case studies.
- `src/hooks`: `useReveal`, `useParallax`, `useMagnetic`, `useLerpFollow`, `useLenis`, `useReducedMotion`, `useHotkey`, `useLocalTime`, `useScrollDirection`.
- `src/styles`: `tokens.css`, `intro.css`, `globals.css`.
- Before finishing any change, verify: `npm run check` (`typecheck`, `lint`, `format:check`) and `npm run build`.
