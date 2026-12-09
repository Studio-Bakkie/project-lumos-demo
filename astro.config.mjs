// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

/* GitHub Pages builds set SITE and BASE_PATH (see .github/workflows/deploy.yml). */
const SITE = process.env.SITE || SITE_URL;
const BASE_PATH = process.env.BASE_PATH || "/";
/** @param {string} pathname */
const stripBase = (pathname) =>
  BASE_PATH !== "/" && pathname.startsWith(BASE_PATH)
    ? pathname.slice(BASE_PATH.length) || "/"
    : pathname;

export default defineConfig({
  site: SITE,
  base: BASE_PATH,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(stripBase(new URL(page).pathname)),
    }),
  ],
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/assets/fonts/inter-regular.woff2"],
          },
        ],
      },
    },
  ],
  vite: { build: { cssTarget: "safari15.4" } },
});
