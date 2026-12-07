import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      category: z.enum(['일상', '여행', '에세이']),
      tags: z.array(z.string()).default([]),
      coverImage: z.union([image(), z.string().url()]),
      coverAlt: z.string().default('블로그 포스트 대표 이미지'),
    }),
});

export const collections = { posts };
