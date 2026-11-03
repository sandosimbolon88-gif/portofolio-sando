import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Artikel blog: src/content/blog/id/*.md (Indonesia) dan src/content/blog/en/*.md (Inggris).
// Lihat contoh format di src/content/blog/_contoh-artikel.md
const blog = defineCollection({
  loader: glob({ pattern: ['{id,en}/**/*.{md,mdx}'], base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      /** Nama file artikel padanannya di bahasa lain (tanpa .md), kalau ada. */
      translation: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
