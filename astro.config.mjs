import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

export default defineConfig({
  // Your domain (used for the sitemap and RSS feed)
  site: "https://akmail.co.in",
  integrations: [mdx(), sitemap()],
});
