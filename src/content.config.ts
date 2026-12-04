import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      tagline: z.string(),
      summary: z.string(),
      role: z.string(),
      year: z.string(),
      context: z.string(),
      stack: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), href: z.string().url() })),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })),
      // A screenshot pair (light and dark) or a single phone screen.
      cover: z
        .object({
          light: image(),
          dark: image().optional(),
          alt: z.string(),
          kind: z.enum(['desktop', 'phone']),
        })
        .optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).optional(),
      // A journey across systems, drawn as connected steps when there is no screenshot.
      flow: z
        .array(z.object({ system: z.string(), step: z.string() }))
        .optional(),
      // Heading shown beside the flow.
      flowTitle: z.string().default('One request across the platform, with no manual step.'),
      // A drawn screen with sample values, for work whose real screens cannot be shown.
      mock: z.enum(['console']).optional(),
      architecture: z
        .array(z.object({ name: z.string(), detail: z.string() }))
        .optional(),
    }),
});

export const collections = { work };
