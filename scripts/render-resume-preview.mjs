// Renders page 1 of the resume PDF to src/assets/resume-page1.png, the preview shown on phones
// (where inline PDFs don't display reliably). Re-run after replacing the PDF.
//
// Usage: node scripts/render-resume-preview.mjs
//
// Needs Playwright (local playwright-core, or the one bundled with the global @playwright/cli) and
// a network connection: pdf.js is loaded from cdnjs inside the headless browser.

import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const pdfPath = path.resolve("public/resume/Staker_Jason_Resume.pdf");
const out = path.resolve("src/assets/resume-page1.png");
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174";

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
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }).catch(() => chromium.launch()));
const page = await browser.newPage();
await page.setContent(`<!doctype html><script src="${PDFJS}/pdf.min.js"></script>`);
await page.waitForFunction(() => "pdfjsLib" in window);
const pngUrl = await page.evaluate(
  async ({ base64, worker }) => {
    const lib = window.pdfjsLib;
    lib.GlobalWorkerOptions.workerSrc = worker;
    const data = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const pdf = await lib.getDocument({ data }).promise;
    const first = await pdf.getPage(1);
    // About 1100 px wide: sharp at 2x on a phone.
    const viewport = first.getViewport({ scale: 1100 / first.getViewport({ scale: 1 }).width });
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await first.render({ canvasContext: ctx, viewport }).promise;
    return canvas.toDataURL("image/png");
  },
  { base64: readFileSync(pdfPath).toString("base64"), worker: `${PDFJS}/pdf.worker.min.js` },
);
writeFileSync(out, Buffer.from(pngUrl.split(",")[1], "base64"));
await browser.close();
console.log(`Wrote ${out}`);
