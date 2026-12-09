import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const documents = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/documents' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    eyebrow: z.string(),
    label: z.string().optional(),
    publicationStatus: z.string().optional(),
    revision: z.string().optional(),
    sourceFile: z.string().optional(),
    section: z.string(),
    order: z.number(),
  }),
});

export const collections = {
  documents,
};
