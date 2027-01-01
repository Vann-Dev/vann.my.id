import type { Work } from './works';
import type { Post } from './blog';
import type { Experience, ExperienceProject } from '../data/experience';

export const SITE_URL = 'https://www.vann.my.id';
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export type JsonLdNode = Record<string, unknown>;

export function absoluteUrl(path: string): string {
	return new URL(path, SITE_URL).href;
}

export function personSchema(): JsonLdNode {
	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: 'Stevan Vincent',
		alternateName: ['Vann', 'Vann-Dev'],
		url: `${SITE_URL}/`,
		email: 'mailto:me@vann.my.id',
		jobTitle: 'Software Engineer',
		hasOccupation: {
			'@type': 'Occupation',
			name: 'Software Engineer',
			occupationLocation: {
				'@type': 'Country',
				name: 'Indonesia',
			},
		},
		description:
			'Software engineer based in BSD, Tangerang Selatan, Indonesia. Builds React, TypeScript and Go products and ships AI features for real business workflows.',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Tangerang Selatan',
			addressRegion: 'Banten',
			addressCountry: 'ID',
		},
		areaServed: {
			'@type': 'Country',
			name: 'Indonesia',
		},
		worksFor: {
			'@type': 'Organization',
			name: 'PT Diviza Global Sinergi',
			address: {
				'@type': 'PostalAddress',
				addressLocality: 'Jakarta',
				addressCountry: 'ID',
			},
		},
		knowsAbout: [
			'React',
			'TypeScript',
			'Next.js',
			'Go',
			'Laravel',
			'Tailwind CSS',
			'PostgreSQL',
			'Redis',
			'Prisma',
			'Docker',
			'GitHub Actions',
			'Cloudflare',
			'AI agents',
			'Large language model integration',
		],
		sameAs: [
			'https://github.com/Vann-Dev',
			'https://www.linkedin.com/in/stevanvincent/',
			'https://cv.vann.my.id/',
		],
	};
}

export function websiteSchema(): JsonLdNode {
	return {
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		url: `${SITE_URL}/`,
		name: 'Stevan Vincent',
		inLanguage: 'en',
		publisher: { '@id': PERSON_ID },
	};
}

export function profilePageSchema({
	url,
	title,
	description,
}: {
	url: string;
	title: string;
	description: string;
}): JsonLdNode {
	return {
		'@type': 'ProfilePage',
		'@id': `${url}#webpage`,
		url,
		name: title,
		description,
		isPartOf: { '@id': WEBSITE_ID },
		about: { '@id': PERSON_ID },
		mainEntity: { '@id': PERSON_ID },
		inLanguage: 'en',
	};
}

export function collectionPageSchema(works: Work[], url: string): JsonLdNode {
	return {
		'@type': 'CollectionPage',
		'@id': `${url}#webpage`,
		url,
		name: 'Projects — Stevan Vincent',
		description:
			'Selected product work by Stevan Vincent: GachaStore, Snapldr, Helx, ParleyAi and more, with stack, role and measurable results.',
		isPartOf: { '@id': WEBSITE_ID },
		inLanguage: 'en',
		mainEntity: {
			'@type': 'ItemList',
			numberOfItems: works.length,
			itemListElement: works.map((work, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				url: absoluteUrl(`/works/${work.id}`),
				name: work.data.title,
			})),
		},
	};
}

export function workSchema(work: Work, url: string): JsonLdNode {
	return {
		'@type': 'CreativeWork',
		'@id': `${url}#work`,
		name: work.data.title,
		url,
		description: work.data.summary,
		creator: { '@id': PERSON_ID },
		dateCreated: work.data.year,
		keywords: work.data.stack.join(', '),
		isPartOf: { '@id': WEBSITE_ID },
		inLanguage: 'en',
	};
}

export function blogCollectionPageSchema(posts: Post[], url: string): JsonLdNode {
	return {
		'@type': 'CollectionPage',
		'@id': `${url}#webpage`,
		url,
		name: 'Blog — Stevan Vincent',
		description:
			'Notes by Stevan Vincent on software engineering, interface design, motion and building useful products for the web.',
		isPartOf: { '@id': WEBSITE_ID },
		inLanguage: 'en',
		mainEntity: {
			'@type': 'ItemList',
			numberOfItems: posts.length,
			itemListElement: posts.map((post, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				url: absoluteUrl(`/blog/${post.id}`),
				name: post.data.title,
			})),
		},
	};
}

export function blogPostingSchema(post: Post, url: string): JsonLdNode {
	return {
		'@type': 'BlogPosting',
		'@id': `${url}#article`,
		headline: post.data.title,
		description: post.data.description,
		...(post.data.image ? { image: absoluteUrl(post.data.image) } : {}),
		url,
		mainEntityOfPage: url,
		datePublished: post.data.pubDate.toISOString(),
		dateModified: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
		author: { '@id': PERSON_ID },
		publisher: { '@id': PERSON_ID },
		keywords: post.data.tags.join(', '),
		isPartOf: { '@id': WEBSITE_ID },
		inLanguage: 'en',
	};
}

export function experiencePageSchema(experience: Experience, url: string): JsonLdNode {
	return {
		'@type': 'WebPage',
		'@id': `${url}#webpage`,
		url,
		name: `${experience.role} at ${experience.company}`,
		description: experience.summary,
		isPartOf: { '@id': WEBSITE_ID },
		inLanguage: 'en',
		about: {
			'@type': 'Organization',
			name: experience.company,
			address: {
				'@type': 'PostalAddress',
				addressLocality: experience.location,
			},
		},
	};
}

export function projectPageSchema(
	experience: Experience,
	project: ExperienceProject,
	url: string,
): JsonLdNode {
	return {
		'@type': 'CreativeWork',
		'@id': `${url}#work`,
		name: project.title,
		url,
		description: project.summary,
		creator: { '@id': PERSON_ID },
		dateCreated: project.year,
		keywords: project.stack.join(', '),
		isPartOf: { '@id': absoluteUrl(`/experience/${experience.slug}#webpage`) },
		inLanguage: 'en',
	};
}

export function breadcrumbSchema(
	items: Array<{ name: string; url?: string }>,
): JsonLdNode {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			...(item.url ? { item: item.url } : {}),
		})),
	};
}

export function faqSchema(
	items: Array<{ question: string; answer: string }>,
	url?: string,
): JsonLdNode {
	return {
		'@type': 'FAQPage',
		...(url ? { '@id': `${url}#faq`, url } : {}),
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer,
			},
		})),
	};
}

export function jsonLdGraph(nodes: JsonLdNode[]) {
	return {
		'@context': 'https://schema.org',
		'@graph': [personSchema(), websiteSchema(), ...nodes],
	};
}
