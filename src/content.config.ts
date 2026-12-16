import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	// Load data from Markdown files on disk
	loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/blog" }),
	schema: z.object({
		title: z.string(),
		// Shorter title for search results / browser tab (keep under ~55 chars). Falls back to `title`.
		seoTitle: z.string().optional(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		heroImageAlt: z.string().optional(),
		// Topics used to pick "Related posts" (e.g. seo, speed, wordpress, security, calls).
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { blog };
