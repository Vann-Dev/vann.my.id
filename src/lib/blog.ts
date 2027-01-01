import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);

	return posts.sort((a, b) => {
		const byDate = b.data.pubDate.getTime() - a.data.pubDate.getTime();
		if (byDate !== 0) return byDate;

		return a.data.title.localeCompare(b.data.title);
	});
}

export function getReadingTime(post: Post): number {
	const words = (post.body ?? '')
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;

	return Math.max(1, Math.ceil(words / 220));
}

export function formatPostDate(date: Date): string {
	return new Intl.DateTimeFormat('en-US', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(date);
}
