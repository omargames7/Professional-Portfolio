import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		tags: z.array(z.string()),
		order: z.number().int(),
		cartridgeLabel: z.string(),
		links: z
			.object({
				repo: z.string().url().optional(),
				demo: z.string().url().optional(),
				video: z.string().url().optional(),
			})
			.optional(),
		coverImage: z.string().optional(),
	}),
});

export const collections = { projects };
