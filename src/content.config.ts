import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SECTION_SLUGS, LEGACY_SECTIONS } from './lib/sections';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  // Images live in src/assets/images and are resized at build time.
  schema: ({ image: img }) => z.object({
    title: z.string(),
    dek: z.string(),
    // Older slugs (news, launches, science) are still accepted and mapped to a current section.
    section: z.preprocess((v) => (typeof v === 'string' && v in LEGACY_SECTIONS ? LEGACY_SECTIONS[v] : v), z.enum(SECTION_SLUGS)),
    type: z.enum(['News', 'Feature', 'Analysis', 'Explainer', 'Opinion']).default('News'),
    // Accepts 'maya-okafor' or a CMS path like 'src/content/authors/maya-okafor.md'.
    author: z.string().transform((v) => v.split('/').pop()!.replace(/\.md$/, '')),
    date: z.coerce.date(),
    image: img().optional(),
    imageAlt: z.string().optional(),
    imageCaption: z.string().optional(),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const authors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/authors' }),
  schema: ({ image: img }) => z.object({
    name: z.string(),
    role: z.string(),
    photo: img().optional(),
    beats: z.array(z.string()).default([]),
    email: z.string().optional(),
    social: z.string().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { articles, authors };
