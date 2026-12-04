---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/work/[slug].astro"]
---

# Surface brief: landing page and work pages

Scope: `/` (landing) and `/work/[slug]` (project pages). Visitor mode: Experience. The work leads from the first viewport.

Audience and job: recruiters at space and launch companies skimming on a phone for 7 to 15 seconds; flight-software engineers drilling into a project page. Success is an email, an opened Resume, or a project page. Proof comes only from info-doc claims, written as plain facts. Constraints: no render or project photo in the landing first viewport, fast on phones, fully readable without JavaScript.

Landing order: hero field, Selected work, Experience (logos under the dates), About (Jason's text), Photos (images and videos with captions), footer.

## Direction contract

THESIS: The site is a live deep-sky survey field: Jason's projects are the brightest, most detailed sources in it, each targeted and labeled, and a slow thin gravitational lens drifts through the field bending the galaxies behind it. It refuses the category default of a hero image over a grid of project cards.

OWN-WORLD: A WebGL deep field on near-black (#04060b): spirals with bulges and clumpy arms, edge-on disks with dust lanes, ellipticals, and stars with six-point diffraction spikes, in warm cream, infrared orange and a few cool blues, across three depth layers. Targeting marks and leader lines in infrared orange (#ff9d4d), measured values in a monospace, display type large in warm cream. A still frame of the same field stands in with JavaScript off, under reduced motion and on low-end phones. No photographs on the landing hero, no stock starfields, no planets, no neon.

STORY: The visitor sees a survey field whose labeled sources are real projects, reads what each is in plain facts, and opens a project or emails Jason, opens the Resume, GitHub or LinkedIn.

FIRST VIEWPORT: Full-bleed live field. Each featured project is a bespoke bright galaxy inside a large orange corner-bracket targeting mark (Lock-on treatment, chosen in the /prototype round; no crosshairs), labeled with its name and start-month designation. No plate shows by default: hovering or keyboard-focusing a source tightens its mark and opens a plate with the summary and status (Rocket Flight Simulator adds three plain readout facts); plates near the right edge open leftward. Phones show marks and names only, each a link. Name large at the lower left with a short factual line beneath; Resume, Email, GitHub and LinkedIn at the lower right, visible on a 390 px screen. The lens drifts slowly and stays clear of labels and text.

FORM: The Survey Field, position 7 of 7 on the grounded list after re-roll 2 (steered to space itself, away from document artifacts). Signature interaction: the drifting thin-lens gravitational lens, plus pointer parallax across the depth layers. seed:78089cb391d65748

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Whether the ring-galaxy CNN joins the selected work (copy review).
