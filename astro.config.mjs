import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// For a USER site (username.github.io) the base path is "/" and you only
// need to set `site` to your full URL. If you ever move this to a PROJECT
// repo (username.github.io/repo), also add: base: "/repo".
export default defineConfig({
  site: "https://your-username.github.io",
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      // Black & white friendly code theme.
      theme: "github-light",
      wrap: true,
    },
  },
});
