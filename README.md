# Franco Gregorio — Portfolio

Personal developer portfolio for **Franco Gregorio**, Full-Stack Engineer, hosted at [francogregorio.com](https://francogregorio.com).

## Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4 with contrast-verified CSS design tokens (`src/styles/tokens.css`)
- **Motion:** CSS-first hero & preloader, Lenis smooth scroll, lazy-loaded GSAP (`ScrollTrigger` + `SplitText`), Motion (`LazyMotion`), raw WebGL2 hero field shader
- **Carousels:** Embla Carousel + wheel gestures (Selected Work carousel & case study gallery lightbox)
- **Content:** Typed content modules (`src/content/`) + MDX case studies (`src/content/work/*.mdx`)
- **Fonts & OG:** Self-hosted General Sans, Geist, Geist Mono and Instrument Serif (`next/font/local`) + statically rendered dynamic OG images (`next/og`)
- **Resume Pipeline:** Print-ready HTML/CSS source (`resume/FrancoGregorioResume.html`) compiled to an ATS-friendly 1-page PDF (`public/FrancoGregorioResume.pdf`) via headless Chrome/Edge

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Press `⌘K` (macOS) or `Ctrl K` (Windows/Linux) for the command palette, including the layout grid and cursor toggles.

### Rebuilding the Resume PDF

After editing `resume/FrancoGregorioResume.html`, regenerate `public/FrancoGregorioResume.pdf`:

```bash
npm run resume
```

## Verification

```bash
npm run check   # tsc --noEmit + eslint . + prettier --check .
npm run build   # production static build + dynamic OG generation
```
