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

export const experiences: Experience[] = [
	{
		slug: 'pt-diviza-global-sinergi',
		period: 'Feb 2026 — Now',
		role: 'Frontend Developer (Part-time)',
		company: 'PT Diviza Global Sinergi',
		logo: '/images/diviza-logo.webp',
		location: 'Jakarta, Indonesia',
		summary:
			'Building React and TypeScript products for occupational health, recruitment, and workforce operations used by thousands of people across Indonesia.',
		tags: ['React', 'TypeScript', 'Chakra UI', 'API integration'],
		description: [
			'At Diviza, I design and build web applications for medical check-ups, recruitment, contracts, and payroll. The work replaces manual email coordination and one-by-one participant management with automated notifications, spreadsheet imports, and clearer handoffs between hospitals, HSSE teams, workers, and doctors.',
			'I work across the frontend end to end, from mapping the functional specification to API integration and production delivery. I also helped migrate two applications from Redux Toolkit to React Context.',
		],
		projects: [
			{
				slug: 'mcu-platform',
				title: 'MCU Platform',
				year: '2026',
				image: '/images/diviza-mcu-2.webp',
				gallery: [
					'/images/diviza-mcu-1.webp',
					'/images/diviza-mcu-3.webp',
					'/images/diviza-mcu-4.webp',
					'/images/diviza-mcu-5.webp',
				],
				summary:
					'A React application that digitises medical check-up workflows for hospitals, HSSE teams, workers, and doctors.',
				role: 'Frontend development',
				stack: ['React', 'TypeScript', 'Excel automation', 'API integration'],
				description: [
					'The platform replaces manual email threads and individual participant coordination with automated notifications and a shared status flow.',
					'I mapped the functional specification, built the frontend, and integrated the backend APIs. Automated Excel imports let hospitals publish results to HSSE, workers, and IHC doctors without re-entering the data.',
				],
				links: [],
			},
			{
				slug: 'pertamina-marine-solutions',
				title: 'Pertamina Marine Solutions',
				year: '2026',
				image: '/images/pertamina-marine-solutions-1.webp',
				gallery: [],
				summary:
					'A suite of four workforce applications used by more than 7,000 people in Indonesia.',
				role: 'Frontend development',
				stack: ['React', 'TypeScript', 'Chakra UI', 'React Context'],
				description: [
					'The suite covers recruitment, MCU, contracts, and payroll across internal teams, talent, and company customers.',
					'I built the recruitment, marketing, and attendance modules with Chakra UI, then helped migrate two applications from Redux Toolkit to React Context.',
				],
				links: [],
			},
		],
		links: [],
	},
	{
		slug: 'freelance-frontend-developer',
		period: 'Feb 2025 — Apr 2025',
		role: 'Freelance Frontend Developer',
		company: 'PT Mantera Murni Internasional',
		logo: '/images/mantera-murni-logo.webp',
		location: 'Tangerang, Indonesia',
		summary:
			'Built a corporate website and product catalogue for PT Mantera Murni Internasional, with a Laravel and Filament CMS the team could operate independently.',
		tags: ['Laravel', 'Filament PHP', 'MySQL', 'Frontend'],
		description: [
			'Working with one other developer, I helped replace an older company profile with a faster, more reliable product catalogue experience for Mantera Murni. The client needed to manage and publish products without depending on the development team.',
			'We implemented CRUD workflows in Laravel and Filament PHP, connected the catalogue to the frontend, and improved performance and reliability. The site now serves more than 10,000 visitors each month.',
		],
		projects: [
			{
				slug: 'mantera-murni',
				title: 'Mantera Murni',
				year: '2025',
				image: '/images/mantera-murni-home.webp',
				gallery: [
					'/images/mantera-murni-about.webp',
					'/images/mantera-murni-products.webp',
					'/images/mantera-murni-contact.webp',
				],
				summary:
					'A corporate website and self-service product catalogue for PT Mantera Murni Internasional.',
				role: 'Frontend development',
				stack: ['Laravel', 'Filament PHP', 'MySQL'],
				description: [
					'Mantera Murni needed a company site that could present its products clearly while giving the team direct control over the catalogue.',
					'I built the frontend and integrated the Laravel and Filament PHP CRUD workflow, replacing the previous system with a faster experience now used by more than 10,000 visitors per month.',
				],
				links: [
					{
						label: 'Visit website',
						href: 'https://www.manteramurni.com/',
					},
				],
			},
		],
		links: [],
	},
];
