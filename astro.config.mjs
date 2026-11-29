// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The production address. If you change domain or host, change it here.
export default defineConfig({
  site: "https://mrnarman.netlify.app",
  integrations: [sitemap()],
});