import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** Short intro shown under the title on the post page. */
    description: z.string(),
    /** First tag is the primary one: it sets the post colour and is used by the blog filters. */
    tags: z.array(z.string()).min(1),
    /** Optional cover image path (under /public). Without it a comic halftone placeholder is drawn. */
    cover: z.string().optional(),
    /** Label shown on the placeholder art when there is no cover. */
    art: z.string().default('illustration'),
    /** Optional sticky-note text beside the cover on the post page. Use \n for line breaks. */
    sticker: z.string().optional(),
    /** Overrides the computed reading time, e.g. "6 min read". */
    readTime: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: file('./src/data/projects.json'),
  schema: z.object({
    name: z.string(),
    desc: z.string(),
    url: z.string().url(),
    color: z.enum(['yellow', 'blue', 'pink', 'green']),
    /** Lower = more important. The home page shows the top 5. */
    rank: z.number(),
  }),
});

const reads = defineCollection({
  loader: file('./src/data/reads.json'),
  schema: z.object({
    type: z.enum(['book', 'post']),
    title: z.string(),
    author: z.string(),
    /** Month read, e.g. "2026-09". Newest first on the page. */
    date: z.string().regex(/^\d{4}-\d{2}$/),
    note: z.string(),
    url: z.string(),
    cover: z.string().optional(),
  }),
});

export const collections = { blog, projects, reads };
