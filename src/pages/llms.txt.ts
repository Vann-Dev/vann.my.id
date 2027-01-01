import type { APIRoute } from 'astro';
import { getWorks } from '../lib/works';
import { getPosts } from '../lib/blog';
import { experiences } from '../data/experience';
import { hiring } from '../data/hiring';
import { socialLinks } from '../data/socials';
import { absoluteUrl } from '../lib/seo';

export const GET: APIRoute = async () => {
	const works = await getWorks();
	const posts = await getPosts();
	const lines: string[] = [
		'# Stevan Vincent',
		'',
		'> Stevan Vincent is a software engineer based in BSD, Tangerang Selatan, Indonesia. He builds web products with React, TypeScript, Go, Laravel and PostgreSQL, and ships AI features such as ParleyAi.',
		'',
		'This site is the personal portfolio of Stevan Vincent (GitHub: Vann-Dev). It documents seven independent projects built between 2024 and 2026, two professional roles, and a Markdown-powered blog.',
		'',
		'## About',
		'',
		`- [Home](${absoluteUrl('/')}): Who Stevan is, what he builds, current role, CV and contact.`,
		'- [Curriculum vitae](https://cv.vann.my.id/): Full role history, skills and education.',
		'',
		'## For recruiters',
		'',
		`- [Hire Stevan Vincent](${absoluteUrl('/hire')}): ${hiring.availability} as a ${hiring.role}. Onsite in Jakarta or Tangerang, hybrid in Jakarta, or remote in Indonesia. Based in BSD, Tangerang Selatan, Indonesia (GMT+7).`,
		`- [Download CV (PDF)](${hiring.cvPdfUrl}): Current two-page curriculum vitae.`,
		`- [Email](mailto:${hiring.email}): ${hiring.email}`,
		'',
		'## Selected work',
		'',
	];

	for (const work of works) {
		const summary = work.data.summary ?? `${work.data.title}, a project by Stevan Vincent.`;
		lines.push(
			`- [${work.data.title}](${absoluteUrl(`/works/${work.id}`)}): ${summary} (${work.data.year})`,
		);
	}

	lines.push('', '## All work', '', `- [Works index](${absoluteUrl('/works')}): All seven projects, 2024–2026.`);

	if (posts.length > 0) {
		lines.push(
			'',
			'## Writing',
			'',
			`- [Blog index](${absoluteUrl('/blog')}): Notes on engineering, interface design and motion.`,
			'',
		);

		for (const post of posts) {
			lines.push(
				`- [${post.data.title}](${absoluteUrl(`/blog/${post.id}`)}): ${post.data.description}`,
			);
		}

		lines.push('');
	}

	lines.push('## Experience', '');

	for (const experience of experiences) {
		lines.push(
			`- [${experience.role} at ${experience.company}](${absoluteUrl(`/experience/${experience.slug}`)}): ${experience.period}, ${experience.location}. ${experience.summary}`,
		);
	}

	lines.push('', '## Experience projects', '');

	for (const experience of experiences) {
		for (const project of experience.projects) {
			lines.push(
				`- [${project.title}](${absoluteUrl(`/experience/${experience.slug}/${project.slug}`)}): ${project.summary}`,
			);
		}
	}

	lines.push('', '## Contact and profiles', '');

	for (const social of socialLinks) {
		lines.push(`- [${social.label}](${social.href}): ${social.handle}`);
	}

	lines.push('', '## Optional', '');
	lines.push(`- [Sitemap](${absoluteUrl('/sitemap-index.xml')}): XML sitemap of every page.`);
	lines.push('');

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
