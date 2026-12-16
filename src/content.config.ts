import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tech: z.array(z.string()),
    role: z.string(),
    period: z.string(),
    logo: z.string().optional(),
    liveUrl: z.string().optional(),
    githubUrl: z.string().optional(),
    writeupUrl: z.string().optional(), // public architecture write-up repo
    featured: z.boolean().default(false),
    order: z.number().default(0),
    ogHook: z.string().optional(), // headline on the OG image (the win, not the description)
    ogStat: z.string().optional(), // optional giant number on the OG image
    ogSub: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
