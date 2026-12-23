export interface ExperienceProject {
	slug: string;
	title: string;
	year: string;
	image: string;
	gallery: string[];
	summary: string;
	role: string;
	stack: string[];
	description: string[];
	links: {
		label: string;
		href: string;
	}[];
}

export interface Experience {
	slug: string;
	period: string;
	role: string;
	company: string;
	logo: string;
	location: string;
	summary: string;
	tags: string[];
	description: string[];
	projects: ExperienceProject[];
	links: {
		label: string;
		href: string;
	}[];
}

// Replace these placeholder entries with your real roles and history.
export const experiences: Experience[] = [
	{
		slug: 'your-current-role',
		period: '2024 — Now',
		role: 'Your current role',
		company: 'Company name',
		logo: '/images/company-logo-placeholder-1.svg',
		location: 'City, Country',
		summary:
			'A short description of the work you do, the team you are part of, and what you have helped ship.',
		tags: ['Product', 'Front-end', 'AI'],
		description: [
			'Replace this paragraph with the story of the role: the product, the team, and the problem you were brought in to solve.',
			'Use a second paragraph for the part you owned, the constraints you worked within, and how the work changed over time.',
		],
		projects: [
			{
				slug: 'project-one',
				title: 'Project name 01',
				year: '2025',
				image: '/images/exam.webp',
				gallery: ['/images/hero-1.jpg', '/images/hero-2.jpg'],
				summary:
					'A short summary of the product, the problem it solved, and the part of it you worked on.',
				role: 'Design and front-end development',
				stack: ['Astro', 'TypeScript', 'GSAP'],
				description: [
					'Start with the context: who the project was for, why it existed, and what needed to change.',
					'Then describe the work you owned, the decisions you made, and how the final result came together.',
				],
				links: [],
			},
			{
				slug: 'project-two',
				title: 'Project name 02',
				year: '2024',
				image: '/images/exam2.png',
				gallery: ['/images/hero-3.jpg'],
				summary:
					'Another project from this role, with the outcome and your contribution kept short and clear.',
				role: 'Product design and development',
				stack: ['React', 'Node.js', 'Motion'],
				description: [
					'Use this space for the project background and the reason it mattered to the team.',
					'Follow it with the work itself and the result: what shipped, what changed, and what you learned.',
				],
				links: [],
			},
		],
		links: [],
	},
	{
		slug: 'previous-role',
		period: '2022 — 2024',
		role: 'Previous role',
		company: 'Company name',
		logo: '/images/company-logo-placeholder-2.svg',
		location: 'City, Country',
		summary:
			'Another role, another chapter. Swap this copy for the work you actually owned and the tools you used.',
		tags: ['Design systems', 'Full-stack', 'Motion'],
		description: [
			'Describe the company and team, then explain the part of the product you worked on.',
			'Add the details that make this role distinct: the scale, the process, and the outcome.',
		],
		projects: [
			{
				slug: 'project-one',
				title: 'Project name 01',
				year: '2023',
				image: '/images/hero-1.jpg',
				gallery: ['/images/exam.webp', '/images/hero-2.jpg'],
				summary:
					'A representative project from this role, with the scope and outcome you want to highlight.',
				role: 'Design systems and front-end development',
				stack: ['React', 'TypeScript', 'Storybook'],
				description: [
					'Explain the product or system, the team around it, and the problem this project addressed.',
					'Describe the work you led and the result: what shipped, what improved, and what it enabled.',
				],
				links: [],
			},
			{
				slug: 'project-two',
				title: 'Project name 02',
				year: '2022',
				image: '/images/hero-2.jpg',
				gallery: ['/images/exam2.png', '/images/hero-3.jpg'],
				summary:
					'Use this card for another launch, experiment, internal tool, or improvement from the role.',
				role: 'Full-stack development',
				stack: ['Next.js', 'PostgreSQL', 'GSAP'],
				description: [
					'Set up the project with the company context and the problem you were solving.',
					'Close with the work, the result, and the details that make the project worth opening.',
				],
				links: [],
			},
		],
		links: [],
	},
];
