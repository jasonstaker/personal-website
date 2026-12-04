// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://jasonstaker.dev",
  output: "static",
  // Vercel's cleanUrls serves /work/rocket-sim from work/rocket-sim.html; canonicals match that.
  trailingSlash: "never",
  // Stylesheets are small, so they go inline: no render-blocking CSS requests.
  build: { format: "file", inlineStylesheets: "always" },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
