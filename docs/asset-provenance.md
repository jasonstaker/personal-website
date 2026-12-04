# Asset provenance

Every raster or video the site ships, with where it came from. Update this file when an asset is added, replaced or regenerated.

| File | Source | How it was made | Rights |
|---|---|---|---|
| `src/assets/field.png` | Generated | `npm run field:still` (`scripts/render-field.mjs`) calls `__fieldStill(2400, 1500)` from `src/scripts/survey-field.ts`, seed 1975. Still fallback for the live landing hero. | Original work |
| `src/assets/field-band.png` | Generated | Same script, `__fieldStill(2400, 1500, 1975, false, 0.125)`: the same frame with galaxies mostly at about 1/8 density and a few clusters near 1/2. Header bands on the project, Resume and 404 pages. | Original work |
| `src/assets/field-tile.png` | Generated | Same script, `__fieldStill(2048, 2048, 2024, true, 0.125)`: seamless tile, seed 2024, galaxies mostly at about 1/8 density with a few clusters near 1/2 and a sparser void or two with a seeded density map. Faint background behind the page sections. | Original work |
| `src/assets/work/schwarzschild-render.jpg` | Jason's Schwarzschild ray tracer | `assets/sample_output.jpg` from the ray tracer repo; on the previous site as `public/projects/schwarzschild-ray-tracer.jpg` (commit 388f47f, 2026-03-06). | Jason's own render |
| `public/projects/2d-physics-demo.mp4`, `.webm` | Jason's 2D physics engine | Re-encoded from `../2d-physics-demo/assets/2d-physics-demo.gif` with ffmpeg: trimmed to 3.3–32.7 s (help overlay is outside that span), full recorded window including the in-app FPS/entities readout, minus the bottom 2 pixel rows (a white line from the screen capture), scaled to 1080x602, 30 fps. H.264 CRF 28 and VP9 CRF 40. | Jason's own recording |
| `src/assets/work/physics-poster.png` | Same GIF | Frame at 10 s, same crop and scale as the video. | Jason's own recording |
| `src/assets/experience/hotb-logo.png` | HOTB Software Solutions logo | Carried over from the previous site (commit 388f47f, 2026-03-06). Shown as a cream silhouette via CSS mask. | Company trademark, used to identify a past employer |
| `src/assets/experience/ubc-uas-logo.png` | UBC Uncrewed Aircraft Systems logo | Carried over from the previous site (commit 388f47f). Kept as the source for the mark below; not rendered. | Team trademark |
| `src/assets/experience/ubc-uas-mark.png` | Derived | Mark only, cropped from `ubc-uas-logo.png` (region 525x350 from the top left, then trimmed) so its small wordmark text isn't rendered. | Team trademark |
| `src/assets/experience/visier-logo.png` | Visier Inc. logo | Added in commit 5b5c8f3 (2026-09-12). | Company trademark, used to identify an employer |
| `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Generated | "J" outlined from Bricolage Grotesque (the site's display font, SIL OFL) with a drawn orbit and moon; ICO (16/32/48) and 180 px PNG rendered from the SVG with sharp. | Original work |
| `public/og.jpg` | Generated | `node scripts/render-og.mjs`: a crop of `src/assets/field.png` with the name, the landing lede and one targeting mark, in the site's fonts. 1200x627 JPEG for link previews. | Original work |
| `src/assets/resume-page1.png` | Jason's resume PDF | `node scripts/render-resume-preview.mjs`: page 1 of `public/resume/Staker_Jason_Resume.pdf` rendered with pdf.js, 1100 px wide. Shown on phones. | Jason's own document |
| `src/data/AeroTech_J415W.eng` (drawn as the thrust curve, not a raster) | ThrustCurve.org | Measured test-stand data, copied from `rocket-sim/config/AeroTech_J415W.eng`; credited in the figure caption. | ThrustCurve.org data, credited |

Company and team logos identify where Jason worked and link to each organization's site; they are not altered beyond the single-color silhouette.

## Photos

`src/assets/photos/*.jpg` (10 files) are Jason's own photos, supplied by him on 2026-12-04 with a list of descriptions. The captions in `src/content/photos/*.md` are lightly edited from that list. The source files carry no EXIF or location metadata, and the site serves resized WebP copies made at build time.
