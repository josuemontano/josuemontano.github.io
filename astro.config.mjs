// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import pagefind from "astro-pagefind";
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://josuemontano.github.io",
  redirects: { "/": "/blog" },
  prefetch: { prefetchAll: true },
  integrations: [
    expressiveCode({
      themes: ["github-dark-default", "github-light-default"],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => `[data-theme="${theme.type}"]`,
      styleOverrides: {
        borderRadius: "0",
        borderColor: "var(--color-line)",
        codeBackground: "var(--color-surface-050)",
        codeFontFamily: "var(--font-mono)",
        uiFontFamily: "var(--font-sans)",
        frames: {
          frameBoxShadowCssValue: "none",
          editorTabBarBackground: "var(--color-surface-100)",
          editorActiveTabBackground: "var(--color-surface-050)",
          terminalBackground: "var(--color-surface-050)",
          terminalTitlebarBackground: "var(--color-surface-100)",
          terminalTitlebarBorderBottomColor: "var(--color-line)",
        },
      },
    }),
    mdx(),
    sitemap(),
    // Code frame headers only hold labels such as "Terminal window", which would pollute the excerpts.
    pagefind({ indexConfig: { excludeSelectors: [".expressive-code figcaption"] } }),
  ],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: ["100 900"],
      styles: ["normal", "italic"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Space Grotesk",
      cssVariable: "--font-space-grotesk",
      weights: ["300 700"],
      styles: ["normal"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: ["100 800"],
      styles: ["normal", "italic"],
      fallbacks: ["monospace"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
