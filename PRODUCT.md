# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters at space and launch companies screening candidates for a flight-software internship, usually on a phone, often arriving from LinkedIn or the Resume. They give the site a 7 to 15 second skim and decide whether to keep reading.

Secondary: flight-software engineers on those teams who drill into a project page before or during an interview, and who will test every line for 15 minutes in a deep dive. Every claim must survive that reader.

## Product Purpose

The personal site of Jason Staker, a B.Sc. Computer Science student at the University of British Columbia (GPA 4.0 / 4.0, expected graduation December 2028). It exists to make it obvious that he wants to work in the space industry and to land an off-cycle (Fall 2027 or Spring 2028) flight-software internship. Target order: Rocket Lab first, then SpaceX, then comparable launch and spacecraft companies.

A visit succeeds when the visitor emails Jason, opens the Resume, or drills into a project page or its repo. LinkedIn is the second contact channel.

## Positioning

C++ simulation and onboard autonomy software:

- Rocket Flight Simulator (repo `rocket-sim`): a sole-authored C++17 point-mass (3-DOF) rocket flight simulator with tested RK4, motor, atmosphere and gravity models.
- UBC UAS: two ROS 2 nodes that ran on the drone's Jetson Nano companion computer and were flown at AEAC 2026, where the mission node's autonomous approach received full marks and the team placed 4th overall.
- A Schwarzschild ray tracer and a 2D rigid-body physics engine, both in C++17.

Never position him as having "flight software experience"; he has not been on a flight-software team. The UAS work is onboard autonomy software on a companion computer, and the rocket simulator is a simulator.

## Operating Context

- Live at `https://jasonstaker.dev` on Vercel. Static output; no backend, forms or accounts.
- Visitors come from LinkedIn (including the Featured card, whose preview depends on static Open Graph tags), the Resume PDF, GitHub and direct links. Phone first, laptop second.
- All facts come from the sibling `info-doc` repo (`../info-doc`): `00_RULES.md`, `01_CANONICAL_FACTS.md` (wins any conflict), `02_INDEX.md` and `entries/`. Every factual line on the site carries a claim ID in `docs/claims-map.md`.
- Copy style follows `../resume/GOALS.md`.
- Jason edits a project, the about text, the photo collection or the Resume PDF by changing one file, without a chat.
- A second pass by early March 2027 adds an embedded flight-computer project at the top of the work list, with its own claim language.

## Capabilities and Constraints

- Landing page order: hero (survey field with the projects as sources, contact and Resume links), selected work, experience with company logos, a personal about section, a photo and video collection with captions, footer. One page per featured project, a Resume page, a custom 404.
- Project pages: visual or demo first, then Overview, How it's built, Testing (only what was compared, against what, to what tolerance), Status (in progress or done) and the repo link.
- Status and ownership wording follow 00_RULES: never upgrade a status, "I built" only for `sole` or `led` claims, team results attributed to the team.
- Team results are stated without a "self-reported" qualifier on this site (Jason's decision, overriding 00_RULES §1.5 for the website only).
- Photos of Jason and his interests (outdoor ones included) are allowed in the photo section (Jason's decision, 2026-12-02, overriding the Chunk 5 plan). Project photos never sit in the landing page's first viewport.
- Never on the site: anything about Raytheon; phone number or home address; the global and per-entry do-not-claim terms in info-doc (for example "flight software experience", "6-DOF", "embedded", "HITL", any rocket-sim apogee figure, "Hawkeye", an expanded "AEAC").
- Graduation is shown as December 2028 only.
- Copy is strictly factual: one fact per line from an info-doc claim. No verification-first framing, no explanatory flourishes, no "X, not Y" juxtapositions, no taglines or slogans. "Resume" is spelled without accents.
- Only claims marked `public: yes`. Visier work stays general (VIS-C04, C05, C09, C11). Staker Legal Technology names no client, firm or attorney and never implies the system is in production.
- Media must stay light: real work visible fast on a phone, nothing heavy blocking first paint.

## Brand Commitments

- Name: Jason Staker. Domain: `jasonstaker.dev`.
- Contact, in order: email `jason.staker@yahoo.com`, LinkedIn `linkedin.com/in/jstaker`, GitHub `github.com/jasonstaker`.
- Space-themed and beautiful, made by someone who wants to work in the industry. Nothing generic or AI-looking.

## Evidence on Hand

- Repos (public): `github.com/jasonstaker/rocket-sim`, `github.com/jasonstaker/schwarzschild-blackhole-renderer`, `github.com/jasonstaker/2d-physics-demo`.
- Media: the Schwarzschild render (ray tracer page only) (`../schwarzschild-blackhole-renderer/assets/sample_output.jpg`), the rocket-sim flight plot (`../rocket-sim/docs/img/flight.png`), the 2D physics demo GIF (`public/projects/2d-physics-demo.gif`, to be converted to video).
- Resume PDF supplied by Jason at `public/resume/`.
- Experience (canonical): Visier Inc., Software Developer Co-op, Platform Framework team (Sep 2026 to Apr 2027); Staker Legal Technology, Software Developer (Contract) (May 2026 to present); UBC UAS, software team member then autonomy sub-team (Sep 2025 to present); HOTB Software Solutions, Software / Business Development Intern (May to Sep 2025) and Quality Assurance Intern (Jun to Jul 2023).
- Certification: Transport Canada Advanced RPAS certificate (March 2026).
- Personal photos, videos and about text: Jason supplies them; sections stay hidden until they exist.
- Absent, and not to be fabricated: live demos, UAS photos or video (Jason supplies only what the team allows), testimonials, metrics not in info-doc, any rocket-sim apogee value.

## Product Principles

1. The work is the proof. Show real systems with plain, specific facts a flight-software engineer respects.
2. Respect a recruiter's phone. Within the first screen: who Jason is, what he builds, and how to reach him or get the Resume.
3. Claim only what info-doc supports, at its exact status and ownership.
4. Make the space ambition unmistakable without slowing the page or hiding the projects.
5. Keep it editable. Every change Jason needs is one file.

## Accessibility & Inclusion

WCAG AA contrast (4.5:1 body, 3:1 large, including text over imagery), full keyboard navigation with visible focus, `prefers-reduced-motion` respected (no non-essential motion), and all content readable with JavaScript disabled.
