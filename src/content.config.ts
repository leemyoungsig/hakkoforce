import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 게시물(글쓰기): src/content/posts/*.md
const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['ko', 'ja']).default('ko'),
    summary: z.string().optional(),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// 동경 Tokyo 산책(사진 중심): src/content/walks/*.md
const walks = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/walks' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['ko', 'ja']).default('ko'),
    place: z.string().optional(),
    photo: z.string().optional(),
    caption: z.string().optional(),
    // 'contain' 이면 사진을 자르지 않고 전체를 보여 줍니다(안내판·도표 등).
    fit: z.enum(['cover', 'contain']).default('cover'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, walks };
