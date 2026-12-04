# Chunk 5 plan: rebuild jasonstaker.dev (Claude Code session)

Start the session with: "Read `docs/CHUNK-05-PLAN.md` and work through it phase by phase. Stop at each STOP."

Research behind this plan: project doc `claude/chunk-05-research.md` (Dec 1, 2026).

---

## Ground rules (apply to every phase)

- **Facts:** every factual line on the site must trace to a claim in `../info-doc` (`00_RULES.md`, `01_CANONICAL_FACTS.md`, `entries/*.md`). If 01_CANONICAL_FACTS disagrees with anything, it wins. If something seems true but isn't recorded, ask Jason. Don't write it.
- **Never on the site:**
  - "6-DOF" (rocket-sim is 3-DOF); "flight software experience";
  - "embedded", "microcontroller", "HITL" (until Chunk 6 has results);
  - apogee figures; "validated" except RK4 convergence, motor model, atmosphere;
  - "high-performance" or a speedup number for the ray tracer (say "multithreaded with OpenMP");
  - "Hawkeye"; expanding "AEAC";
  - anything Raytheon;
  - Visier internals or security framing;
  - Staker Legal client, firm or attorney names, "TrustAd";
  - phone, address, headshot;
  - outdoor hobbies.
- **Team results** are the team's: "UBC UAS placed 4th overall (self-reported)".
- **Graduation:** "December 2028" (off-cycle rule).
- **Copy style:** `../resume/GOALS.md`. No "spearheaded / leveraged / robust / passionate", no em-dash chains, no triplets. Write fresh copy for the web; it doesn't need to match the GitHub or LinkedIn wording.
- **Git:** edit files only. Jason stages, commits, pushes and deploys. Work on a branch `redesign`. No DNS, Vercel or account changes.
- **Design skills:** use impeccable (`.claude/skills/impeccable`), emil-design-eng and playwright-cli as their SKILL.md files direct. Run impeccable `context` after Phase 1, not before.

---

## Phase 0: Decision (STOP until answered)

Visual direction: **A Flight Plan**, **B Telemetry**, or **C Lensing** (recommended). Summaries are in section 3 of the research doc. A is C without the shader. If Jason doesn't answer, plan for C and build the shader last (Phase 6), so A ships either way.

## Phase 1: Fix PRODUCT.md

Rewrite `PRODUCT.md`, keeping impeccable's schema header. Required changes:
- **Goal:** an off-cycle (Fall 2027 / Spring 2028) flight-software internship. Rocket Lab first, then SpaceX and similar.
- **Positioning:** builds physical systems from first principles in C++. Onboard autonomy software on a companion computer (Jetson) for UBC UAS. rocket-sim with a numerically verified core. Never "flight software experience".
- **Mode:** Experience (portfolio). Readers: recruiters on phones, then engineers drilling into project pages.
- **Delete:** headshots, Yosemite GIF, mountain biking, RFP scraper, student calendar, website-as-project.
- **Contact:** jason.staker@yahoo.com, linkedin.com/in/jstaker, github.com/jasonstaker. Résumé PDF supplied by Jason at `public/resume/`.
- **Experience:** dates and titles from 01_CANONICAL_FACTS. PRODUCT.md's "Founding Software Developer, Jun–Aug 2026" is wrong. The canonical line is Staker Legal Technology, Software Developer (Contract), 2026-05–ongoing.

Then run impeccable `context`.

## Phase 2: Migrate to Astro (static)

- **Scaffold:**
  - Astro, static output;
  - `@astrojs/react`, only for the shader island;
  - Tailwind 4 through `@tailwindcss/vite`;
  - `@astrojs/sitemap`, replacing `scripts/generate-sitemap.mjs`.
- **Remove the SPA setup:** delete `vercel.json`'s catch-all rewrite and React Router. Vercel builds Astro static with no adapter.
- **Content collections** (`src/content/`):
  - `work/*.md` frontmatter: `title`, `slug`, `summary` (one line), `status` (`in-progress` | `done`), `updated` (date), `order`, `repo`, `media` (`{type: image|video, src, poster?, alt}`), `stack` (≤4).
  - Body sections, fixed order: What and why → How it's built → How it's verified (validated claims only, each with its method) → Status and next.
  - `experience.ts`, or a collection with org, title, dates and one line each.
- **Routes:**
  - `/` landing;
  - `/work/[slug]`;
  - `/resume` (serves or links the PDF);
  - custom `404`.
  - Delete About, Contact, Projects and Experience pages; their content folds into the landing.
- **SEO layout** writes these into the static HTML on every page: `<title>`, description, canonical, `og:title`, `og:type`, `og:url`, `og:image` (absolute URL), `og:description`, `twitter:card=summary_large_image`.
- **CI:** keep lint + `astro check` + build.

## Phase 3: Visual world (STOP for Jason's review)

- Run impeccable new-work in the "world" variant for the chosen direction and write DESIGN.md: type pair, palette, spacing, motion rules.
- **C:** near-black, warm off-white text, one ember accent taken from the render. A grotesk plus a mono for data. Calm editorial body.
- **A:** off-white paper, strict grid, one signal red. Each project is a "sheet" with a title block (status, revision date, verification method).
- **Avoid:**
  - starfields, parallax planets, neon;
  - SpaceX black + condensed caps + amber telemetry (sold as AI drop-in themes now);
  - card grids with chip clouds.
- Show Jason static comps of the landing hero and one project page at 390 px and 1440 px before building everything.

## Phase 4: Content

**Landing, in order:**
1. Hero: name, one line on what he builds, and links to résumé, email, GitHub, LinkedIn. Real work visible on the first 390 px screen.
2. "What I've been up to": dated, 3–5 short lines, editable in one file.
3. Selected work: rocket-sim, Schwarzschild ray tracer, UBC UAS, 2D physics engine. Leave an empty first slot for the embedded project (pass 2) without rendering a placeholder.
4. Experience: Visier, Staker Legal Technology, UBC UAS, HOTB.
5. Footer: contact.

**Project pages:** draft one per project from info-doc entries (`rocket-sim.md`, `schwarzschild-ray-tracer.md`, `physics-engine-2d.md`, `ubc-uas.md`). Status chips: rocket-sim and UAS "In progress"; ray tracer and physics engine "Done".

**Deliverable for review:** a table of every factual line → claim ID. Run `../info-doc/tools/lint_claims.py` if it applies to the copy. STOP for Jason to edit and approve the copy.

## Phase 5: Media

- `2d-physics-demo.gif` (13.4 MB) → MP4 (H.264, `-preset veryfast`) + WebM with ffmpeg, rendered as `<video autoplay loop muted playsinline>`.
- Ray-tracer render → `astro:assets` responsive AVIF/WebP. It's the static hero fallback and the LCP image in C.
- rocket-sim flight plot (from the rocket-sim repo README; no apogee labels).
- UAS media: Jason supplies it, and only what the team allows to be posted.
- Delete unused assets: the GIFs, headshots, `personal-website.png`, RFP and calendar screenshots, logos if they're unused.
- OG image: 1200×627 JPEG, built from the render plus name and one line.

## Phase 6: Lensing hero (C only)

- **Component:** React island `LensingHero`, mounted `client:idle`. The static render underneath is the LCP element and stays visible until the first frame draws.
- **Physics:** a WebGL2 fragment shader. Per pixel, integrate the Schwarzschild null geodesic in the orbital plane with fixed-step RK4 on u'' + u = 3Mu² (u = 1/r). This is the same math as the C++ renderer, ported. Sample a background texture by the escape direction; pixels where r falls below the horizon are black. Cursor or device tilt moves the camera slightly.
- **Performance:**
  - cap DPR at 1.5;
  - render at reduced resolution and upscale;
  - pause with IntersectionObserver when off-screen and on `visibilitychange`;
  - adaptive step count: drop quality if frame time stays above 20 ms.
- **Don't run the shader** (keep the static image) when any of these hold: `prefers-reduced-motion: reduce`, no WebGL2, `navigator.connection.saveData`, or low-end heuristics such as `deviceMemory < 4`.
- **Caption:** say it's a live browser port of the renderer's geodesic integration. Don't say the C++ renderer runs in the browser.
- **info-doc:** this is new code. Ask Jason before adding a claim to `entries/portfolio-website.md` or `entries/schwarzschild-ray-tracer.md`.

## Phase 7: Verify

- **Lighthouse mobile** on `/` and one project page: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms. No image over ~300 KB on the landing.
- **Playwright screenshots** at 390×844 and 1440×900, light and dark if both exist. Fix what one look shows, then look again.
- **Reduced motion emulated:** static hero, no scroll-driven motion.
- **JS disabled:** the landing and project pages are fully readable.
- **Contrast** ≥ 4.5:1 body, 3:1 large, including text over the hero. Keyboard navigation with visible focus.
- **Raw HTML** (`curl` the built page): OG tags present with absolute URLs.
- **Links:** LinkedIn, GitHub, the three repos, mailto and the résumé PDF all resolve.
- impeccable `audit`, then `polish`.

## Phase 8: Handoff to Jason

- Summarize the diff: files added, removed and changed.
- **Jason does:** commit, push, open the Vercel preview, check it on his phone, merge, then run LinkedIn Post Inspector on `https://jasonstaker.dev`. Re-add the Featured item, because old cards don't refresh.
- **README:** how to edit a project (one markdown file), how to edit "What I've been up to", how to swap the résumé PDF.
- **Second pass (by early March 2027):** the embedded project goes first with its demo, using Chunk 6 claim language only. Update the rocket-sim page from Chunk 7.

## Definition of done (first pass)

The direction is chosen and applied consistently. The site is live on mobile and desktop and meets the Phase 7 targets. Each project has a visual, a plain explanation, verification where applicable and an honest status. Every line traces to info-doc. The OG preview has been checked. Jason can edit a project without a chat.
