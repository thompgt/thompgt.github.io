import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    /** Lower numbers show first. */
    order: z.number().default(100),
    featured: z.boolean().default(false),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    /** Background image for the project card (path in /public). */
    cover: z.string().optional(),
    /** Credit line for a cover photo that needs attribution, with a link to its source. */
    coverCredit: z.object({ text: z.string(), url: z.string().url() }).optional(),
    /** Detail-page bullets shown under the summary. */
    highlights: z.array(z.string()).optional(),
    screenshots: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }))
      .optional(),
    /** README-style badges: `logo` is a Simple Icons slug, `color` the badge background. */
    stack: z
      .array(z.object({ name: z.string(), color: z.string(), logo: z.string().optional(), dark: z.boolean().optional() }))
      .optional(),
    /** Layer / tools table under the badges. */
    stackLayers: z.array(z.object({ layer: z.string(), tools: z.string() })).optional(),
  }),
});

export const collections = { projects };
