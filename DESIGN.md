---
name: Jason Staker
description: A live deep-sky survey field where the projects are the brightest, targeted sources.
colors:
  void: "#04060b"
  plate: "#070a12"
  cream: "#f2e6d0"
  cream-bright: "#fff4e2"
  cream-dim: "#cdbfa6"
  cream-faint: "rgb(242 230 208 / 0.14)"
  ir: "#ff9d4d"
  ir-soft: "#ffc48f"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 9vw, 8.5rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.2vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.2rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title-sm:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.6vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.45
  small-xs:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.4
  data:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.01em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  focus: "2px"
  full: "50%"
spacing:
  gutter: "max(clamp(1rem, 4vw, 4.5rem), env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))"
  measure: "58ch"
  section: "clamp(4.5rem, 10vw, 8rem)"
  spread: "clamp(3rem, 6.5vw, 5.5rem)"
  bracket-pad: "0.7rem"
components:
  button-primary:
    backgroundColor: "{colors.ir}"
    textColor: "{colors.void}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "48px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "48px"
  contact-link:
    textColor: "{colors.cream}"
    typography: "{typography.body}"
    height: "44px"
  contact-link-hover:
    textColor: "{colors.ir-soft}"
  source-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.cream-dim}"
    rounded: "{rounded.none}"
    padding: "0.8rem 0.95rem"
    width: "17rem"
  bracket-control:
    backgroundColor: "rgb(4 6 11 / 0.45)"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
    size: "48px"
  nav-link:
    textColor: "{colors.cream}"
    typography: "{typography.body}"
    padding: "0.6rem 0"
---

# Design System: Jason Staker

## Overview

**Creative North Star: "The Survey Field"**

The site is a live deep-sky survey field on near-black. Jason's projects are the brightest, most detailed sources in it, each locked inside an infrared-orange corner-bracket targeting mark and labeled like a catalog entry, while a slow thin gravitational lens drifts through the background galaxies and bends them. Everything below the hero continues the same field faintly, as a tiled backdrop that fades in under each page and fades out before the footer, so the whole site reads as one instrument view.

The type is large, warm and confident: Bricolage Grotesque in cream, tight-tracked and heavy at display sizes, set against measured values in Martian Mono. Orange is the instrument's own color: it draws targets, leaders, underlines, the focus ring and anything ongoing, and it never fills large surfaces except the one primary button. Surfaces are flat; depth comes from the field's three parallax layers and from dark scrims that keep text readable over it. Density is generous: wide section spacing, a 58ch reading measure, and spreads that give each project a full row.

Confirmed rejections from the direction contract: no photographs or renders in the landing first viewport, no stock starfields, no planets, no neon, no crosshair reticles, and no hero-image-over-a-card-grid layout.

**Key Characteristics:**
- Near-black void with a procedural galaxy field (live WebGL2 on the landing hero, still frames and a faint tile everywhere else).
- Four-corner brackets in 1.5px orange are the one framing device for anything targeted.
- Warm cream display type in Bricolage Grotesque; measured values, dates and statuses in Martian Mono.
- Square corners and hairline dividers; no shadows, no filled cards.
- Motion that locks on, tightens and draws, always skippable under reduced motion.

## Colors

A two-hue instrument palette: warm cream light on a blue-black void, with infrared orange as the single accent.

### Primary
- **Infrared Orange** (ir): the targeting color. Corner brackets, plate borders and leader ticks, link underlines, contact icon strokes, the focus outline, the active rail marker, the ongoing stretch and node of the Experience track, the thrust curve, the selection highlight, and the fill of the one primary button.
- **Soft Infrared** (ir-soft): orange's text-safe partner. Used for data that should read as live or current: start-month designations, status ("In progress" / "Done"), track dates, fact labels, photo dates and counts, and the hover color of contact links. Also the brighter bracket color on focus and on a hovered spread.

### Neutral
- **Void** (void): the page, the theme color, and the base of every scrim gradient. Text on the primary button.
- **Instrument Plate** (plate): translucent dark panel color for hover plates (at 95%) and behind work visuals inside brackets (at 92%).
- **Cream** (cream): default text and headings; the silhouette color of company logos; the drawn data points in diagrams.
- **Bright Cream** (cream-bright): page-title h1s only, so the largest type sits a step above body cream.
- **Paper** (paper, #ffffff): only behind the resume PDF and its page-1 preview, so the document reads as paper while it loads.
- **Dim Cream** (cream-dim): secondary text: ledes, summaries, prose paragraphs, org names, captions, figure labels.
- **Faint Cream** (cream-faint): hairlines. Footer rule, spread dividers, fact and list separators, rail line, photo borders.

The field shader itself also paints in pale cool blues; that blue lives only inside the generated galaxies and has no UI role.

### Named Rules
**The Infrared Voice Rule.** Orange marks what is targeted, active or interactive. It appears as lines, strokes and small marks; the primary button is its only solid fill. Text in orange is always Soft Infrared and always data.

**The Warm Light Rule.** All text is cream on void, in three steps (bright for titles, cream for content, dim for support). There is no pure white and no grey.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, system-ui), self-hosted variable woff2, optical sizing on
**Body Font:** Bricolage Grotesque, the same family
**Label/Mono Font:** Martian Mono (with ui-monospace), self-hosted variable woff2

**Character:** One expressive grotesque carries everything from the 8.5rem name to body copy, its optical sizing doing the work a pairing would; Martian Mono is the instrument readout, used small with tabular figures.

### Hierarchy
- **Display** (600, clamp 3.2rem to 8.5rem, 0.9): page titles only, in Bright Cream. The landing name sets slightly looser (-0.04em, 0.88).
- **Headline** (600, clamp 2.4rem to 4.25rem, 1): section titles on the landing page and h2s in project write-ups.
- **Title** (600, clamp 1.5rem to 2.2rem, 1.08): project names in spreads, Experience role titles (capped at 1.7rem), pager titles, the closing Status heading.
- **Title Small** (600, 1.15rem, 1.15): source names in the field, component sub-headings (h3) in write-ups, 404 links, spread summaries and About text (at body weight).
- **Lead** (400, clamp 1.2rem to 1.4rem, 1.45): the summary under a page title and the first paragraph of a write-up.
- **Body** (400, 1.0625rem, 1.6; prose 1.7): running text at 58ch, or 62ch in the project reading column.
- **Small** (400, 0.95rem; token --step-sm): plate summaries, photo captions, the section rail, phone source names.
- **Extra small** (400, 0.8rem; token --step-xs): plate readout rows.
- **Data** (Martian Mono 400, 0.75rem, 0.01em, tabular figures): dates, statuses, stacks, fact labels, figure captions, counts. SVG diagram labels use the same face at 11px (19px in viewBox units on phones).

All headings balance their lines; paragraphs use pretty wrapping.

### Named Rules
**The Measured Values Rule.** Martian Mono is for values a reader could check: dates, statuses, units, counts, credits. Never for headings, prose or buttons.

**The One Role Per Step Rule.** Each step of the scale has one job, and each is clearly larger than the next; new text picks an existing step instead of adding a size.

## Layout

Full-bleed field bands with content held inside a fluid side gutter (1rem to 4.5rem, widened by the notch in landscape). The landing hero is at least the full small-viewport height (640px floor): on desktop sources are absolutely placed by percentage, the name sits lower left and the four contact links lower right, both clear of the lens path. On phones the hero flows top to bottom (marks in a staggered auto-fill grid, then the name, then the links), so enlarged text pushes content down instead of overlapping. Other pages open with a shorter field band with the title at its bottom edge: project pages up to 62svh, and Resume and 404 share one band component (up to 30svh / 280px). Every page top clears the header's measured height (--header-h), which grows when text is enlarged.

Below the hero, sections are separated by large vertical space (4.5rem to 8rem) rather than rules. Selected work uses full-width spreads on a 7:5 grid with the visual alternating sides and a hairline between spreads. Experience is a vertical track: a 13rem date-and-logo column beside the role. Project pages use a three-column reading grid: a 10rem section rail, the write-up at 62ch, and a sticky 15rem to 19rem facts column; the project visual spans the whole grid as its first row so its edges line up with the columns. About sets its text beside a small readout on a 7:5 grid from 1100px, then the photos run in a horizontal snap carousel that bleeds to the screen edges at one shared height. The last spread and last track item drop their bottom padding so the section padding alone sets the rhythm.

Breakpoints, by behavior: at 1100px the project rail drops away, the About readout stacks under the text, the tablet hero stacks its links under the name and marks past the middle put their label under the mark; at 860px the Resume sheet gives way to a page-1 preview image and the actions; at 760px spreads, the track and the reading grid collapse to one column, source plates disappear and sources become mark-plus-name links; at 640px the header drops its Experience and About links.

## Elevation & Depth

The system is flat. There are no box-shadows anywhere. Depth comes from the field: three parallax layers in the WebGL hero, the lens bending the far and mid layers, a radial vignette, and dark gradient scrims rising from the bottom of each band so text sits on void. The faint tiled field behind sections is held at 45% opacity and masked to fade at both ends. The only lifted surfaces are the hover plate (near-opaque plate color with a 1px orange border) and the photo viewer, which uses a 90% void layer with a 10px backdrop blur; its square bracketed controls share a 45% void fill with an 8px blur.

### Named Rules
**The Field Is the Depth Rule.** Never add shadows to suggest elevation. Separate layers with the field, a scrim, or a hairline.

**The Still Underneath Rule.** Every live field sits on a still frame of the same generator. The still is the page with JavaScript off, under reduced motion, without WebGL2, with Save-Data on, or on devices reporting under 4 GB of memory.

## Shapes

Square by default: buttons, plates, frames, photos, the track node and the PDF sheet all have hard corners. The signature form is the four-corner bracket: eight 1.5px gradient strokes that draw only the corners of a box, with arms of 22% on targeting marks, 1.1rem to 1.25rem on framed visuals and the Resume sheet, and 0.55rem in dim cream on logo slots. Lines are 1px hairlines for dividers and 1.5px for brackets, the track and list markers (small square outlines). Brackets also mark the carousel and viewer controls. Circles appear only where the subject is round: drawn data points, the field's source dots, and the schematic's target and stand-off rings. One shared `.brackets` utility draws every bracket (color via --c, length via --arm). The focus outline is the one softened corner (2px).

## Components

### Buttons
- **Shape:** square (0px), 48px tall.
- **Primary:** solid Infrared Orange with Void text, weight 600, 1.4rem side padding. Used for "Source on GitHub" and "Open PDF".
- **Quiet:** transparent with a 1px orange border and Cream text ("Download PDF").
- **Press:** scales to 0.97 over 140ms with the house ease. No hover color change; the button is already the loudest object on the page.

### Contact links
Line icon plus label, the site's call to action everywhere (hero, footer, Resume side, project header). Feather icons on a 24px grid, 1em, 1.75 stroke in orange. The label carries its own underline (1px, 70% orange, 0.35em offset). On hover the text turns Soft Infrared, the underline thickens to 2px full orange, and the icon nudges 2px right; press scales to 0.97. Minimum height 44px. Off-site links open in a new tab. Two sizes: 1.05rem and 1.2rem (hero).

### Navigation
Header sits over the field with no bar: the name at left (600), four plain text links at right with 0.6rem block padding. Hover and the current page show the orange underline. Project pages add a sticky section rail: dim-cream links on a hairline, the current section in cream with a 2px orange marker on the line.

### Targeting mark and plate (signature)
Each featured project in the hero is a square mark of four orange corner brackets around its galaxy, with its name (Title Small) and start-month designation (Data, Soft Infrared) beside it. Hover or keyboard focus tightens the mark to 0.82 scale over 200ms and opens a plate: a 17rem panel (22.5rem with readout rows) in plate color with a 1px orange border, joined to the mark by a 0.9rem orange leader tick at its anchored corner. Plates near the right edge open leftward under a right-aligned label; a rightward plate is capped to the space left before the screen edge. The plate enters in 180ms and leaves in 120ms. On load the marks lock on in sequence: the lead mark scales in from 1.45 over 560ms, the rest from 1.3 over 460ms at 140, 240 and 310ms; labels fade with their mark. Phones show marks and names only, each a link.

### Framed visual
Project visuals (images, video, the thrust curve, the approach schematic) sit inside orange corner brackets with 0.7rem padding on a 92% plate background, at 16:9 unless the content sets its own proportions. Hovering a spread lightens the brackets to Soft Infrared over 160ms. Drawn diagrams use hairline grids in faint cream, the data line in orange, points in cream, and Data-face labels; the thrust curve draws in once over 700ms when it first scrolls into view.

### Experience track
A vertical 1.5px line with square nodes. Past roles use a dim cream line and an outlined node; ongoing roles draw their stretch and node in orange. Company logos render as cream silhouettes (CSS mask over the logo's alpha) inside dim-cream corner brackets, turning orange on hover; organizations without a logo show their initials.

### About and photos
The About text (first paragraph in cream, the rest dim) sits beside a three-row readout in the facts-list style: hairline rows, the first rule orange, Data labels in Soft Infrared over cream values. Photos share one height (52vh, clamped 300px to 520px; 62vw on phones) with a faint hairline border and a raised-void placeholder while loading; beneath each, a Data place label in Soft Infrared, then the caption in dim cream. Square 48px controls with corner brackets and a translucent blurred void fill sit on the edges; hover lightens the brackets and icon to Soft Infrared, press scales to 0.96, and each control fades out at its end of the track (it stays focusable; focus moves to the other control). The viewer is full screen on a blurred 90% void, the photo inside orange brackets at its own aspect ratio (the loaded thumbnail shows until the large file arrives), the count, place and caption centered beneath and sized so a long caption never pushes the photo off screen; it fades in over 200ms and out over 150ms while the photo settles from 0.97 scale over 240ms. Arrow keys step through photos. On phones the step controls move under the thumb.

### Facts and pager
The project facts column is a list of hairline-separated rows (the first rule in orange), Data labels in Soft Infrared over cream values, ending with the primary button. The pager is a bracket-framed band with previous and next project titles at Title size, an orange arrow icon that nudges 3px toward its destination on hover, and the direction and start month beneath in Data. The 404 page lists every page as hairline-ruled rows with the same arrow.

## Do's and Don'ts

### Do:
- **Do** frame anything targeted or featured with four 1.5px orange corner brackets, never a full box.
- **Do** keep orange to lines, strokes, small marks and the one primary button; set orange text in Soft Infrared and only for data.
- **Do** put dates, statuses, stacks, units and credits in Martian Mono at 0.75rem with tabular figures.
- **Do** gate hover effects behind `(hover: hover) and (pointer: fine)` and give every mouse affordance a keyboard-focus equivalent.
- **Do** keep touch targets at 44px or more (48px for buttons and round controls).
- **Do** use the house ease (cubic-bezier(0.23, 1, 0.32, 1)), keep exits quicker than entrances, and press-scale controls to 0.96 to 0.97.
- **Do** ship a still frame under every live field and stop the field offscreen, in background tabs, and when frames run long.
- **Do** collapse keyframe choreography to its final state under prefers-reduced-motion; keep fades and color transitions, and remove movement (scale, translate) locally.

### Don't:
- **Don't** place photographs or project renders in the landing first viewport.
- **Don't** use stock starfields, planets, neon or crosshair reticles; the field is procedural and the target is the bracket.
- **Don't** add box-shadows or rounded rectangles; depth comes from the field and scrims, corners stay square.
- **Don't** fill large areas with orange or use it for body text.
- **Don't** set prose or headings in Martian Mono.
- **Don't** let the lens or any motion pass under the name, the contact links or a targeting mark.
