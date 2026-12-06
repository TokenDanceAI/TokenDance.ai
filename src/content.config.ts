import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const editorial = z.object({
  title: z.string().min(1).max(110),
  seoTitle: z.string().min(1).max(47).optional(),
  description: z.string().min(1).max(160),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  translationKey: z.string().optional(),
  author: z.string().default('TokenDance'),
  authorType: z.enum(['Person', 'Organization']).default('Organization'),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  noindex: z.boolean().default(false),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    editorial
      .extend({ heroImage: image().optional(), heroAlt: z.string().optional() })
      .refine((entry) => !entry.heroImage || !!entry.heroAlt, {
        message: 'A cover image requires heroAlt',
      }),
});
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/case-studies' }),
  schema: ({ image }) =>
    editorial
      .extend({
        heroImage: image().optional(),
        heroAlt: z.string().optional(),
        client: z.string(),
        industry: z.string(),
        illustrative: z.boolean().default(false),
        results: z
          .array(
            z.object({ metric: z.string(), value: z.string(), description: z.string().optional() })
          )
          .optional(),
        testimonial: z
          .object({ quote: z.string(), author: z.string(), role: z.string() })
          .optional(),
      })
      .refine((entry) => !entry.heroImage || !!entry.heroAlt, {
        message: 'A cover image requires heroAlt',
      }),
});
const authors = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/authors' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      type: z.enum(['Person', 'Organization']).default('Person'),
      role: z.string(),
      bio: z.object({ en: z.string(), zh: z.string() }),
      avatar: image().optional(),
      credentials: z.array(z.string()).default([]),
      social: z
        .object({
          website: z.url().optional(),
          github: z.url().optional(),
          linkedin: z.url().optional(),
        })
        .optional(),
    }),
});
export const collections = { blog, 'case-studies': caseStudies, authors };
