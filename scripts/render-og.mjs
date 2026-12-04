// Renders the social card (link previews on LinkedIn, Slack, X) to public/og.jpg, 1200x627:
// a crop of the survey field still, the name and the lede, and one orange targeting mark.
// Re-run after changing the name, the lede or the field still.
//
// Usage: npm run dev   (in another terminal; the card uses the site's fonts from /fonts)
//        node scripts/render-og.mjs [url]   (default http://127.0.0.1:4321/)
//
// Needs Playwright (local playwright-core, or the one bundled with the global @playwright/cli).

import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import path from "node:path";
import sharp from "sharp";

const url = process.argv[2] ?? "http://127.0.0.1:4321/";
const out = path.resolve("public/og.jpg");
const W = 1200;
const H = 627;
const LEDE = "Computer science student at UBC. I write C++ simulation and onboard autonomy software.";

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  try {
    return require("playwright-core");
  } catch {
    const globalRoot = execSync("npm root -g").toString().trim();
    const fromCli = createRequire(path.join(globalRoot, "@playwright/cli/package.json"));
    return fromCli("playwright-core");
  }
}

// A crop of the field still, small enough to pass to the page as a data URL.
const field = await sharp("src/assets/field.png")
  .extract({ left: 700, top: 300, width: 1500, height: 784 })
  .resize(W, H)
  .jpeg({ quality: 90 })
  .toBuffer();
const fieldUrl = `data:image/jpeg;base64,${field.toString("base64")}`;

const { chromium } = loadPlaywright();
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }).catch(() => chromium.launch()));
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
// Same origin as the site, so the self-hosted fonts load.
await page.goto(url, { waitUntil: "load" });
await page.evaluate(
  ({ fieldUrl, lede }) => {
    document.head.innerHTML = `<style>
      @font-face { font-family: "Bricolage Grotesque"; font-weight: 200 800; src: url("/fonts/bricolage-grotesque-latin.woff2") format("woff2"); }
      @font-face { font-family: "Martian Mono"; font-weight: 100 800; src: url("/fonts/martian-mono-latin.woff2") format("woff2"); }
      html, body { margin: 0; width: 1200px; height: 627px; overflow: hidden; background: #04060b; }
      .card { position: relative; width: 1200px; height: 627px; background: url("${fieldUrl}") center / cover; }
      .card::after { content: ""; position: absolute; inset: 0;
        background: linear-gradient(to right, rgb(4 6 11 / 0.92) 0%, rgb(4 6 11 / 0.6) 45%, rgb(4 6 11 / 0.1) 80%),
                    linear-gradient(to top, rgb(4 6 11 / 0.85) 0%, transparent 55%); }
      .text { position: absolute; z-index: 1; left: 72px; bottom: 72px; width: 760px; }
      h1 { margin: 0; font: 600 128px/0.9 "Bricolage Grotesque", sans-serif; letter-spacing: -0.04em; color: #fff4e2; }
      p { margin: 28px 0 0; font: 400 30px/1.4 "Bricolage Grotesque", sans-serif; color: #cdbfa6; max-width: 640px; }
      .site { position: absolute; z-index: 1; right: 72px; bottom: 78px; font: 400 20px "Martian Mono", monospace; color: #ffc48f; }
      .mark { position: absolute; z-index: 1; right: 150px; top: 110px; width: 150px; height: 150px; --c: #ff9d4d; --arm: 34px;
        background:
          linear-gradient(var(--c), var(--c)) top left / var(--arm) 3px no-repeat,
          linear-gradient(var(--c), var(--c)) top left / 3px var(--arm) no-repeat,
          linear-gradient(var(--c), var(--c)) top right / var(--arm) 3px no-repeat,
          linear-gradient(var(--c), var(--c)) top right / 3px var(--arm) no-repeat,
          linear-gradient(var(--c), var(--c)) bottom left / var(--arm) 3px no-repeat,
          linear-gradient(var(--c), var(--c)) bottom left / 3px var(--arm) no-repeat,
          linear-gradient(var(--c), var(--c)) bottom right / var(--arm) 3px no-repeat,
          linear-gradient(var(--c), var(--c)) bottom right / 3px var(--arm) no-repeat; }
      .mark::after { content: ""; position: absolute; inset: 38%; border-radius: 50%;
        background: radial-gradient(closest-side, #fff6e6, rgb(255 157 77 / 0.75) 45%, transparent); }
    </style>`;
    document.body.innerHTML = `<div class="card"><span class="mark"></span>
      <div class="text"><h1>Jason Staker</h1><p>${lede}</p></div>
      <span class="site">jasonstaker.dev</span></div>`;
  },
  { fieldUrl, lede: LEDE },
);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, type: "jpeg", quality: 88, clip: { x: 0, y: 0, width: W, height: H } });
await browser.close();
console.log(`Wrote ${out}`);
