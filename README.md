# Jeffery's Blog

Built with [Astro](https://astro.build) and deployed to GitHub Pages at https://blog.jefferyho.cc.

## Development

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev       # http://localhost:4321 (search only works after a build)
npm run build     # astro build + Pagefind search index -> dist/
npm run preview
npm run check     # type-check .astro and .ts files
```

## Writing a post

Create `src/content/post/<slug>/index.md` and put its images in the same folder:

```md
---
title: Post title
description: One-line summary
date: 2026-12-16
slug: my-post          # URL becomes /p/my-post/
categories: [Notes]
tags: [astro]
image: ./cover.png     # optional cover, relative to the post folder
math: true             # optional, KaTeX ($...$ and $$...$$) is always enabled
draft: true            # optional, hidden from production builds
---
```

Reference images with relative paths, e.g. `![alt](./figure.png)`.

## Deployment

- Push to `master` → `.github/workflows/deploy.yml` builds and pushes `dist/` to the `gh-pages` branch.
- Each pull request → `.github/workflows/preview.yml` builds with `BASE_PATH=/pr-preview/pr-<N>/` and
  publishes it to `https://blog.jefferyho.cc/pr-preview/pr-<N>/` via
  [rossjrw/pr-preview-action](https://github.com/rossjrw/pr-preview-action); the preview is removed when the PR closes.
- Repository settings: Pages source = **Deploy from a branch** (`gh-pages`, `/ (root)`).
- Always link internally with `withBase()` from `src/lib/posts.ts`, otherwise links break in previews.
- Previews are `noindex`, and skip Google Analytics and comments.

To build a preview locally: `BASE_PATH=/pr-preview/pr-1/ npm run build`.

## Structure

- `src/config.ts` – site title, menu, GA, utterances comments
- `src/content.config.ts` – post frontmatter schema
- `src/pages/` – routes (`/`, `/page/N/`, `/p/<slug>/`, `/tags/`, `/categories/`, `/archives/`, `/search/`, `/index.xml`)
- `src/layouts/Base.astro`, `src/styles/global.css` – layout and styles
