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
    /** First tag is the primary one: it is shown on the blog list and used by the filters. */
    tags: z.array(z.string()).min(1),
    /** ascii.rest piece drawn at the top of the post page, e.g. "flow-field". */
    piece: z.string().default('flow-field'),
    /** Figure caption for the art. */
    art: z.string().default('illustration'),
    /** Optional quote shown at the right of the figure caption. */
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
    /** Lower = listed first. */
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
  }),
});

export const collections = { blog, projects, reads };
