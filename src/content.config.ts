/**
 * Daily commentaries: src/content/commentary/{en,fi}/{day,christmas}-NN.md
 * Written for the site, then reviewed by Orthodox clergy; `reviewed: true` once approved.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const commentary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/commentary' }),
  schema: z.object({
    reviewed: z.boolean().default(false),
  }),
});

/**
 * Information pages: src/content/pages/{en,fi}/{nativity-fast,tree-of-jesse,about}.md
 * `reviewed: false` marks a page whose theological content still waits for the clergy review.
 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    reviewed: z.boolean().optional(),
  }),
});

export const collections = { commentary, pages };
