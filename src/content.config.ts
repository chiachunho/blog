import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const post = defineCollection({
  // Each post lives in its own folder (src/content/post/<slug>/index.md) next to its images.
  // Folders starting with "_" are drafts and are ignored.
  loader: glob({ pattern: ['*/index.md', '!_*/**'], base: './src/content/post' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      author: z.string().default('Jeffery Ho'),
      date: z.coerce.date(),
      lastmod: z.coerce.date().optional(),
      slug: z.string().optional(),
      image: image().optional(),
      categories: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      math: z.boolean().default(false),
      toc: z.boolean().default(true),
      draft: z.boolean().default(false),
    }),
});

export const collections = { post };
