import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://your-real-domain.com", // ← set this to your real domain
  trailingSlash: "always",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fa"],
    routing: { prefixDefaultLocale: true },
  },
  integrations: [
    mdx(), // ← THIS was missing
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en-US",
          fa: "fa-IR",
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
