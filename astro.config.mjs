// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// PR preview builds set BASE_PATH=/pr-preview/pr-N/ (see .github/workflows/preview.yml).
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://blog.jefferyho.cc',
  base,
  trailingSlash: 'always',
  // Hugo aliases of the about page (src/content/about.md) that the old site served.
  // Astro does not prefix redirect targets with base, so do it here for PR previews.
  redirects: {
    '/about-us': `${base}about/`,
    '/about-hugo': `${base}about/`,
    '/contact': `${base}about/`,
  },
  integrations: [sitemap()],
  markdown: {
    // Astro 7 defaults to Sätteri; remark/rehype plugins (math) need unified().
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
