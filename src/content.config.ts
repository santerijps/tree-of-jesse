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

export const collections = { commentary };
