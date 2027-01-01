export interface Agent {
	id: string;
	index: string;
	name: string;
	role: string;
	summary: string;
	highlights: string[];
	tools: string;
	autonomy: string;
}

export interface AgentFact {
	label: string;
	value: string;
}

export interface AgentPrinciple {
	title: string;
	body: string;
}

export interface AgentOwnership {
	label: string;
	body: string;
}

export const agentsPageTitle = 'AI Agents · Stevan Vincent, Software Engineer';
export const agentsPageDescription =
	'Software engineer Stevan Vincent designs and runs four AI agents in production: they maintain vann.my.id, ship GachaStore features, sync supplier prices, and localise Orca into Indonesian.';

export const agents: Agent[] = [
	{
		id: 'craw',
		index: '01',
		name: 'Craw',
		role: 'Portfolio Site Maintainer',
		summary:
			'Maintains vann.my.id end to end: writes code, runs the build, deploys to production, and verifies the live result.',
		highlights: [
			'Shipped the /hire recruiter page, the open-to-work flow, and the GachaStore metrics refresh across the site and GitHub README.',
			'Works inside a real Astro and Tailwind codebase with design and SEO rules, not a sandbox demo.',
			'Checks every change against the live site after deploy.',
		],
		tools: 'Astro · Tailwind CSS · GSAP · Vercel · GitHub',
		autonomy: 'Ships after review',
	},
	{
		id: 'gachastore',
		index: '02',
		name: 'GachaStore Engineer',
		role: 'Product Engineering',
		summary:
			'Works in the GachaStore codebase (Next.js), directed by me. Most feature work is agent-executed, from database tooling to payment automation.',
		highlights: [
			'Shipped a persistent AI database analyst, dashboard-managed Digiflazz bypass users, a VCGamers auto-withdraw cron, and early delivery with failure tracking.',
			'Moved the runtime to Bun and keeps CI and Docker builds green.',
			'I set the direction and handle what the agent cannot: dashboard access, reverse-engineering the upstream API endpoints, and technical calls.',
		],
		tools: 'Next.js · Bun · PostgreSQL · Redis · Docker',
		autonomy: 'Directed by me',
	},
	{
		id: 'digiflazz-sync',
		index: '03',
		name: 'Digiflazz Sync',
		role: 'Pricing Pipeline',
		summary:
			"Keeps GachaStore's supplier prices current across 123 SKUs on Mobile Legends, Free Fire, and Free Fire Max.",
		highlights: [
			'Runs a four-stage safety pipeline: baseline, plan, precheck, then a dry-run apply.',
			'Writes only on explicit request and produces a structured change report after every run.',
			'94 change reports on file, with a verified run log from the latest sync.',
		],
		tools: 'Python · browser session · Digiflazz seller API',
		autonomy: 'Dry-run first, apply on request',
	},
	{
		id: 'orca-i18n',
		index: '04',
		name: 'Orca i18n',
		role: 'Localisation',
		summary:
			'Maintains the Indonesian translation for the Orca plugin: 100% coverage across 27,191 strings, tracking upstream release 1.4.329.',
		highlights: [
			'Follows a strict style guide I set: formal, neutral Indonesian, with imperative verbs for actions and buttons.',
			'Keeps locale files in sync as upstream adds new strings.',
			'Tracks coverage and release status in the repository README.',
		],
		tools: 'JSON locales · GitHub Actions · Orca plugin',
		autonomy: 'Edits locale, follows style guide',
	},
];

export const agentFacts: AgentFact[] = [
	{ label: 'In production', value: '4 agents, each with a single remit' },
	{ label: 'Surface', value: 'Production code, deployments, supplier pricing, localisation' },
	{ label: 'Guardrails', value: 'Approval gates, dry runs, evidence logs' },
	{ label: 'My role', value: 'Architecture, boundaries, access, hard calls' },
];

export const agentStats = [
	{ value: '4', label: 'agents running in production on my own server' },
	{
		value: '8,275+',
		label: 'GachaStore transactions supported by mostly agent-shipped features',
	},
	{ value: '123', label: 'supplier SKUs managed by the pricing pipeline' },
	{ value: '27,191', label: 'strings at 100% Indonesian coverage for the Orca plugin' },
];

export const agentPrinciples: AgentPrinciple[] = [
	{
		title: 'Narrow scope, hard boundaries',
		body:
			'Each agent owns one domain. The pricing agent does not write code; the localisation agent only touches locale files. Small remits are easier to verify and harder to break.',
	},
	{
		title: 'Approval gates on anything irreversible',
		body:
			'Agents prepare and dry-run. I approve anything that spends money, sends a message, or writes to a third-party dashboard.',
	},
	{
		title: 'Human in the loop, where it matters',
		body:
			'Agents cannot log into third-party dashboards or decide product direction. I handle access, reconnaissance, and calls; they execute.',
	},
	{
		title: 'Evidence, not vibes',
		body:
			'Every run leaves an artifact: a commit, a build, a change report. If it is not verified, it is not done.',
	},
];

export const agentOwnership: AgentOwnership[] = [
	{
		label: 'Architecture',
		body:
			'Tool access, memory, routines, and scope isolation for every agent. Each one runs against real repositories and infrastructure, not a toy sandbox.',
	},
	{
		label: 'Reconnaissance',
		body:
			"Finding where GachaStore's upstream site fetches its API, then designing the sync pipeline around what I found. Agents cannot open those dashboards on their own; that work is mine.",
	},
	{
		label: 'Guardrails',
		body:
			'Approval gates, dry-run stages, and evidence logs that keep automation safe around live money and production traffic.',
	},
];
