// Renders the survey field's still frames: src/assets/field.png (landing hero),
// field-band.png (page header bands) and field-tile.png (faint background tile).
// The still is what visitors see with JavaScript off, under reduced motion, and on
// low-end devices; it is a frame of the same generator as the live field.
//
// Usage: npm run build && npx astro preview   (in another terminal)
//        node scripts/render-field.mjs [url]   (default http://127.0.0.1:4321/)
//
// Needs Playwright. It uses a local `playwright-core` if installed, otherwise the
// one bundled with the global @playwright/cli.

import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import path from "node:path";

const url = process.argv[2] ?? "http://127.0.0.1:4321/";
const out = path.resolve("src/assets/field.png");
// Header bands on the project, Resume and 404 pages: same frame, galaxies mostly at about 1/8 with a few clusters near 1/2.
const bandOut = path.resolve("src/assets/field-band.png");
// Seamless tile for the faint field behind page sections, rendered at 2x. Galaxies sit mostly at about
// 1/8 density, with a few clusters near 1/2 and a sparser void or two (densityMap in survey-field.ts).
// Stars are unchanged in both.
const tileOut = path.resolve("src/assets/field-tile.png");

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

const { chromium } = loadPlaywright();
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "load" });
await page.waitForFunction(() => typeof window.__fieldStill === "function");
const dataUrl = await page.evaluate(() => window.__fieldStill(2400, 1500));
writeFileSync(out, Buffer.from(dataUrl.split(",")[1], "base64"));
const bandUrl = await page.evaluate(() => window.__fieldStill(2400, 1500, 1975, false, 0.125));
writeFileSync(bandOut, Buffer.from(bandUrl.split(",")[1], "base64"));
const tileUrl = await page.evaluate(() => window.__fieldStill(2048, 2048, 2024, true, 0.125));
writeFileSync(tileOut, Buffer.from(tileUrl.split(",")[1], "base64"));
await browser.close();
console.log(`Wrote ${out}
Wrote ${bandOut}
Wrote ${tileOut}`);
