import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;

const yearOf = (work: Work) => Number.parseInt(work.data.year, 10) || 0;

export async function getWorks(): Promise<Work[]> {
	const works = await getCollection('works');

	return works.sort((a, b) => {
		const byYear = yearOf(b) - yearOf(a);
		if (byYear !== 0) return byYear;

		const byOrder = a.data.order - b.data.order;
		if (byOrder !== 0) return byOrder;

		return a.data.title.localeCompare(b.data.title);
	});
}

export async function getFeaturedWorks(): Promise<Work[]> {
	const works = await getWorks();
	return works.filter((work) => work.data.featured);
}
