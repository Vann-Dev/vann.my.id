export interface WorkDiagram {
	id: string;
	title: string;
	label: string;
	summary: string;
}

export const workDiagrams: Record<string, WorkDiagram[]> = {
	gachastore: [
		{
			id: '01-order-fulfillment',
			label: '01 · Order to fulfillment',
			title: 'Order intake, cheapest-first routing, and delivery',
			summary:
				'How VCGamers orders enter the worker, bypass eligible members, resolve SKUs, reserve one Digiflazz ref per unit, confirm the result, and return the product to the buyer.',
		},
		{
			id: '02-resilience-recovery',
			label: '02 · Recovery and fallback',
			title: 'Webhooks, reconciliation, retries, early delivery, and escalation',
			summary:
				'Every non-happy path: duplicate protection, supported failure replacement across alternative SKUs, the nine-minute early-delivery window, cancellation, and manual review.',
		},
		{
			id: '03-pricing-ai',
			label: '03 · Pricing and AI',
			title: 'AI-driven Digiflazz price list, caching, and price guard',
			summary:
				'The operator-side AI loop that maintains the Digiflazz price list, the hourly warmup cache, and the 16-minute worker that matches competitors while enforcing a profit floor.',
		},
		{
			id: '04-operations-finance',
			label: '04 · Operations and cash',
			title: 'Scheduler, low-balance guard, withdrawal, and observability',
			summary:
				'Five scheduled jobs in one process, automatic store closure when Digiflazz balance runs low, VCGamers withdrawals, manual operator tools, and the audit trail.',
		},
		{
			id: '05-ai-analyst-dashboard',
			label: '05 · AI analyst and data',
			title: 'Read-only AI analyst, source of truth, and dashboard',
			summary:
				'How the dashboard and the read-only AI chat read live data through bounded Prisma tools, while keeping every automated write outside the model’s reach.',
		},
	],
};
