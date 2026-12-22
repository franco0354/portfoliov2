# Franco Gregorio — Portfolio

Personal portfolio for **Franco Gregorio**, Full-Stack Web & Mobile Developer, hosted at [francogregorio.com](https://francogregorio.com).

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS v4, `next-themes`, Framer Motion, Lenis smooth scroll
- **Contact API:** Resend (`src/app/api/contact/route.ts`)
- **Resume Pipeline:** Print-ready HTML/CSS source (`resume/FrancoGregorioResume.html`) compiled to an ATS-friendly 1-page PDF (`public/FrancoGregorioResume.pdf`) via headless Chrome/Edge

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

### Environment Variables (`.env.local`)

Configure the contact form email sender using Resend:

- `RESEND_API_KEY`
- `CONTACT_EMAIL`
- `RESEND_FROM_EMAIL`

### Rebuilding the Resume PDF

After editing `resume/FrancoGregorioResume.html`, regenerate `public/FrancoGregorioResume.pdf` with:

```bash
node scripts/build-resume.mjs
```

## Verification

```bash
npm run lint
npm run build
```
