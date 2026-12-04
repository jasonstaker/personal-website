# Chunk 5 plan: rebuild jasonstaker.dev (Claude Code session)

Start the session with: "Read `docs/CHUNK-05-PLAN.md` and work through it phase by phase. Stop at each STOP."

Research behind this plan: project doc `claude/chunk-05-research.md` (Dec 1, 2026). This plan supersedes that doc's visual directions.

---

## What Jason wants

A **beautiful, space-themed** personal site that makes it obvious he wants to work in the space industry, aiming at a flight-software internship. It should be beautiful but not over the top: real work visible fast, nothing that slows a recruiter's phone or hides the projects. He pushes back hard on anything generic or AI-looking.

## Where content comes from

- **All content comes from `info-doc`.** It's a git repo at the same level as this one (`../info-doc`; on this machine `C:\Users\jasonstaker\vscode\info-doc`). The parent path differs between Jason's computers, so always use the relative path.
- **Read first, in this order:**
  1. `00_RULES.md`: how claims may be used, status and ownership wording, the global do-not-claim list.
  2. `01_CANONICAL_FACTS.md`: names, dates, titles, contact details, graduation-date rule, skills table. Wins any conflict.
  3. `02_INDEX.md`.
  4. Every entry in `entries/` for anything the site mentions, including each entry's **Do not claim** list.
- Don't hardcode facts from memory or from the old site; the old site's content files have errors. If something seems true but isn't in info-doc, ask Jason. info-doc is read-only unless Jason asks for a specific edit.
- **Copy style** comes from `../resume/GOALS.md` (sibling repo; read-only): no AI-flavored words, no em-dash chains, no triplets. Write fresh copy suited to a website; it doesn't need to match the GitHub or LinkedIn wording.

## Jason's decisions for this site (these override defaults)

- **Team results without "self-reported".** On the website, state team results plainly (for example the team's AEAC placement) and drop the "self-reported" qualifier. Jason is overriding 00_RULES §1.5 for the site. Keep team attribution ("the team placed…", not "I placed…").
- **Never on the site:**
  - anything about Raytheon;
  - phone number or home address;
  - a photo of Jason;
  - outdoor hobbies.
- **Email** is fine to show.
- **Sections he wants:** an experience section, and a short "what I've been up to" section.
- **Git:** edit files only. Jason stages, commits, pushes and deploys. Work on a branch called `redesign`. No DNS, Vercel or account changes.

---

## Phase 0: Load context

- Read info-doc as described above, `../resume/GOALS.md`, and the research doc if it's available.
- Read every skill in `.claude/skills/` and `.agents/skills/`: impeccable, emil-design-eng, apple-design, animate, choreograph, animation-performance, review-animations, break-ui, playwright-cli, learn-taste, and the rest. Decide which ones fit each phase and use them as their SKILL.md files direct. Don't limit yourself to the ones named in this plan.

## Phase 1: Fix PRODUCT.md

- **Problem:** the current `PRODUCT.md` is stale. It has the wrong internship target, uses "flight software work" wording that 00_RULES bans, lists outdoor content and headshots as assets, and has experience titles and dates that don't match info-doc.
- **Rewrite it from info-doc** and the "What Jason wants" section above:
  - mode: Experience;
  - readers: recruiters on phones first, then engineers drilling into project pages.
- Keep impeccable's schema header, then run impeccable `context`.

## Phase 2: Migrate to Astro (static)

Why: the current React app sets its page tags with JavaScript, so LinkedIn's crawler sees no preview, and it ships a full JavaScript runtime for static content.

- **Scaffold:**
  - Astro, static output;
  - `@astrojs/react` only if an interactive island needs it;
  - Tailwind 4 through `@tailwindcss/vite`;
  - `@astrojs/sitemap`, replacing `scripts/generate-sitemap.mjs`.
- **Remove the SPA setup:** delete `vercel.json`'s catch-all rewrite and React Router. Vercel builds Astro static with no adapter, so the hosting and domain stay the same.
- **Content collections:**
  - one markdown file per project (frontmatter: title, slug, one-line summary, status, updated date, order, repo, media, short stack);
  - an editable "what I've been up to" file;
  - experience data.
  - Jason must be able to update a project by editing one file.
- **Routes:**
  - landing `/`;
  - a page per project;
  - `/resume` (Jason supplies the PDF; display it as given);
  - custom 404.
  - Decide whether anything else earns its own page.
- **SEO layout** writes these into the static HTML of every page: title, description, canonical, `og:title`, `og:type`, `og:url`, `og:image` (absolute URL), `og:description`, `twitter:card=summary_large_image`.
- **CI:** lint + `astro check` + build.

## Phase 3: Explore the space direction (STOP for Jason)

- **Use impeccable's new-work flow** (visual world) plus whichever other design skills fit. Explore widely, then bring Jason **2–3 distinct space-themed directions** as static comps: landing hero and one project page, each at 390 px and 1440 px. Each should be beautiful, clearly space, and clearly someone who wants to work in the industry.
- **Starting points to consider, not a brief.** Go past these based on what you read:
  - Jason's own Schwarzschild black-hole render as hero imagery: it's his work and it's visually strong. A live in-browser lensing effect is possible (open-source WebGL Schwarzschild shaders exist) if it stays light, with the static render as fallback.
  - Real aerospace visual language: the 1975 NASA Graphics Standards Manual, mission patches, flight-plan and technical-drawing typography, launch-telemetry numerals.
  - Real sky and mission imagery: public-domain NASA imagery, actual star catalogs, orbital trajectories and ground tracks, used sparingly.
  - A mission framing for the career story: where he's headed and what he's built toward it.
- **What tends to go wrong:**
  - generic stock starfields, parallax planets and neon;
  - copying launch-provider sites wholesale (SpaceX-style black + condensed caps + amber telemetry is now sold as drop-in AI themes);
  - cookie-cutter dev-portfolio card grids.
  - Space imagery should be real, restrained and fast.
- **After Jason picks:** write DESIGN.md (type, palette, spacing, motion rules) and use learn-taste to capture his corrections as you go.

## Phase 4: Content (STOP for Jason to review the copy)

- **Draft all copy from info-doc.**
  - Decide which projects to feature from what info-doc marks public, its status and ownership, and how strongly each supports a space and flight-software story.
  - Leave room at the top of the work section for the embedded flight-computer project. It arrives in the second pass, by early March 2027, with its own claim language. Don't render a placeholder.
- **Each project page:**
  - visual or demo first;
  - what it is and why;
  - how it's built;
  - how it's verified (only claims info-doc marks `validated`, with their method);
  - honest status (in progress or done);
  - repo link.
- **Deliverable:** a table mapping every factual line on the site to its info-doc claim ID. Run `../info-doc/tools/lint_claims.py` on the copy if it applies.

## Phase 5: Skills (part of the Phase 4 review)

- **Figure out how skills should appear, or whether they need their own section at all.** The source is the info-doc skills table, where every skill cites claims. Only list skills with public support.
- **Some options:**
  - drop the standalone section and let skills show up inside project and experience entries;
  - a short grouped list weighted toward what space and flight-software teams screen for (C/C++, testing against simulated or emulated hardware, telemetry and protocols, numerical simulation);
  - each skill linking to the project that proves it.
- Explore other approaches too, based on what you read in info-doc and the design skills. Don't use a chip cloud of every technology. Recommend one approach, with your reasoning, in the review.

## Phase 6: Media

- **Convert GIFs** (the 2D physics GIF is 13.4 MB) to MP4 (H.264, `-preset veryfast`) and WebM. Render them as `<video autoplay loop muted playsinline>`.
- **Images:** serve through `astro:assets` as responsive AVIF/WebP.
- **Delete** unused assets from the old design.
- **Sources** come from the project repos. Jason supplies UAS media and other originals; ask him for what's missing.
- **OG image:** 1200×627 JPEG in the chosen visual style.

## Phase 7: Signature element (if the chosen direction has one)

If the direction includes something interactive, such as a live lensing hero, follow these rules:
- Build it as an island that loads after first paint. A static image is the first thing visible and stays as the fallback.
- Pause it when it's off-screen or the tab is hidden. Cap the device pixel ratio and degrade quality on slow frames.
- Skip it entirely for `prefers-reduced-motion`, no WebGL2, save-data, or low-end devices.
- Any caption describing it must be true. A browser port of the renderer's math is not "the C++ renderer running in your browser". If it should become an info-doc claim, ask Jason.

## Phase 8: Verify

- **Lighthouse mobile** on the landing and one project page: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms.
- **Playwright screenshots** at 390×844 and 1440×900. Fix what one look shows, then look again.
- **Reduced motion emulated:** no non-essential motion.
- **JavaScript disabled:** all content readable.
- **Contrast** ≥ 4.5:1 body, 3:1 large, including text over imagery. Full keyboard navigation with visible focus.
- **Raw HTML** of the built pages contains the OG tags with absolute URLs.
- **Links:** every link resolves (LinkedIn, GitHub, project repos, email, résumé).
- impeccable `audit`, then `polish`. Final check: every factual line traces to info-doc, and nothing from "Never on the site" appears.

## Phase 9: Handoff to Jason

- Summarize the diff.
- **Jason does:** commit, push, check the Vercel preview on his phone, merge, run LinkedIn Post Inspector on `https://jasonstaker.dev`, and re-add the site to LinkedIn Featured (old cards don't refresh).
- **README:** how to edit a project, how to edit "what I've been up to", how to swap the résumé PDF.

## Definition of done (first pass)

- Jason chose the space direction, and it's applied consistently.
- Live on mobile and desktop, meeting the Phase 8 targets.
- Each featured project has a visual, a plain explanation, verification where applicable, and an honest status.
- Every factual line traces to info-doc.
- The OG preview has been checked.
- Jason can edit a project without a chat.
