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
  // The about page and its old Hugo aliases now point to the personal site.
  redirects: {
    '/about': 'https://jefferyho.cc/',
    '/about-us': 'https://jefferyho.cc/',
    '/about-hugo': 'https://jefferyho.cc/',
    '/contact': 'https://jefferyho.cc/',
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
