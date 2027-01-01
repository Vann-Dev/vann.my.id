import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One JSON file per project in src/data/works. Add a file and it appears
// on /works automatically. Set "featured": true to also list it on the homepage.
const works = defineCollection({
	loader: glob({ pattern: '*.json', base: './src/data/works' }),
	schema: z.object({
		title: z.string(),
		year: z.coerce.string(),
		image: z.string(),
		featured: z.boolean().default(false),
		archived: z.boolean().default(false),
		order: z.number().default(0),
		summary: z.string().optional(),
		role: z.string().optional(),
		stack: z.array(z.string()).default([]),
		description: z.array(z.string()).default([]),
		gallery: z.array(z.string()).default([]),
		diagrams: z.array(z.string()).default([]),
		links: z
			.array(
				z.object({
					label: z.string(),
					href: z.string(),
				}),
			)
			.default([]),
	}),
});

// One Markdown file per post in src/content/blog. The filename becomes the URL,
// so `notes/my-post.md` is published at `/blog/notes/my-post`.
const blog = defineCollection({
	loader: glob({
		pattern: ['**/*.md', '!README.md'],
		base: './src/content/blog',
	}),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		image: z.string().optional(),
		imageAlt: z.string().optional(),
		tags: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
		draft: z.boolean().default(false),
	}),
});

export const collections = { works, blog };
