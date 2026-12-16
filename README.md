# Jeffery's Blog

Built with [Astro](https://astro.build) and deployed to GitHub Pages at https://blog.jefferyho.cc.

## Development

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev       # http://localhost:4321 (search only works after a build)
npm run build     # astro build + Pagefind search index -> dist/
npm run preview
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

## Structure

- `src/config.ts` – site title, menu, GA, utterances comments
- `src/content.config.ts` – post frontmatter schema
- `src/pages/` – routes (`/`, `/page/N/`, `/p/<slug>/`, `/tags/`, `/categories/`, `/archives/`, `/search/`, `/index.xml`)
- `src/layouts/Base.astro`, `src/styles/global.css` – layout and styles
