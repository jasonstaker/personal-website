# jasonstaker.dev

Jason Staker's personal site: selected work, experience and resume. Static Astro site, deployed on Vercel.

## Stack

- Astro 7 (static output, content collections, `astro:assets`)
- Tailwind CSS 4 via `@tailwindcss/vite` for the base reset only (no utility classes), plus `src/styles/global.css`
- WebGL2 survey field in `src/scripts/survey-field.ts`, with a still-image fallback
- `@astrojs/sitemap`

## Routes

- `/` Landing: survey-field hero, Selected work, Experience, About (text, readout and photo carousel)
- `/work/<slug>` Project pages, one per file in `src/content/work/`
- `/resume` Resume PDF inline on desktop, a page-1 preview on phones, with open and download links
- `404` Not-found page

## Content

- `src/content/work/*.md`: projects (front matter schema in `src/content.config.ts`)
- `src/content/experience.yaml`: roles, logos and links
- `src/content/about.md`: About text (body) and readout rows (front matter)
- `src/content/photos/*.md`: carousel photos with captions and place labels (images in `src/assets/photos/`)
- `src/site.ts`: name, email, links, education
- `docs/claims-map.md`: every factual line mapped to its info-doc claim
- `docs/asset-provenance.md`: where every image and video came from

All facts come from `../info-doc`. `npm run lint` runs the copy check (`scripts/check-copy.mjs`).

## Preview locally

```bash
npm install
npm run dev        # live reload at http://localhost:4321
```

Or preview the production build:

```bash
npm run build
npm run preview
```

On Windows, to keep the dev server running independently of an editor or agent session, start it in its own console window and close that window to stop it:

```powershell
Start-Process cmd.exe -ArgumentList '/k','npm run dev -- --host 127.0.0.1 --port 4321' -WindowStyle Minimized
```

## Scripts

- `npm run dev`: dev server
- `npm run build`: static build to `dist/`
- `npm run preview`: serve `dist/`
- `npm run check`: Astro type check
- `npm run lint`: ESLint and the copy check
- `npm run field:still`: re-render the field stills (`src/assets/field.png` for the hero, `field-band.png` for page bands, `field-tile.png` for the background); needs the dev server running
- `node scripts/render-og.mjs`: re-render the social card `public/og.jpg`; needs the dev server running
- `node scripts/render-resume-preview.mjs`: re-render `src/assets/resume-page1.png` after replacing the resume PDF (loads pdf.js from cdnjs)

In dev, Astro serves images from fixed URLs with a long cache. After re-rendering an image, hard-refresh (Ctrl+Shift+R) to see it. Production file names carry a content hash.

## CI

`.github/workflows/ci.yml` runs `npm run lint`, `npm run check` and `npm run build` on pushes and pull requests.

## Deployment

Vercel builds with `npm run build` and serves `dist/`. `vercel.json` sets clean URLs and redirects from the old routes.
