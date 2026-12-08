import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // TODO: replace with your real domain
  site: "https://akmail.co.in",
  integrations: [sitemap()],
});
