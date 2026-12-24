export interface ImageDimensions {
	width: number;
	height: number;
}

export const imageDimensions: Record<string, ImageDimensions> = {
	'/images/cv-qr-code.png': { width: 704, height: 704 },
	'/images/diviza-logo.webp': { width: 512, height: 360 },
	'/images/diviza-mcu-1.webp': { width: 270, height: 478 },
	'/images/diviza-mcu-2.webp': { width: 270, height: 478 },
	'/images/diviza-mcu-3.webp': { width: 1280, height: 960 },
	'/images/diviza-mcu-4.webp': { width: 1280, height: 960 },
	'/images/diviza-mcu-5.webp': { width: 1280, height: 960 },
	'/images/exam.webp': { width: 512, height: 512 },
	'/images/gachastore-dashboard.webp': { width: 1920, height: 934 },
	'/images/gachastore-statistic.webp': { width: 1918, height: 942 },
	'/images/gachastore-transactions.webp': { width: 1918, height: 948 },
	'/images/helx-preview.webp': { width: 1200, height: 600 },
	'/images/mantera-murni-about.webp': { width: 1600, height: 857 },
	'/images/mantera-murni-contact.webp': { width: 1600, height: 857 },
	'/images/mantera-murni-home.webp': { width: 1600, height: 1000 },
	'/images/mantera-murni-logo.webp': { width: 80, height: 80 },
	'/images/mantera-murni-products.webp': { width: 1600, height: 857 },
	'/images/miru-preview.webp': { width: 1200, height: 600 },
	'/images/overtunes-preview.webp': { width: 1200, height: 600 },
	'/images/parleyai-preview.webp': { width: 142, height: 142 },
	'/images/pertamina-marine-solutions-1.webp': { width: 960, height: 1280 },
	'/images/snapldr-faq.webp': { width: 1600, height: 857 },
	'/images/snapldr-features.webp': { width: 1600, height: 857 },
	'/images/snapldr-home.webp': { width: 1600, height: 1000 },
	'/images/snapldr-how-it-works.webp': { width: 1600, height: 857 },
	'/images/stack/cloudflare.svg': { width: 24, height: 24 },
	'/images/stack/codex.svg': { width: 24, height: 24 },
	'/images/stack/docker.svg': { width: 24, height: 24 },
	'/images/stack/firebase.svg': { width: 24, height: 24 },
	'/images/stack/githubactions.svg': { width: 24, height: 24 },
	'/images/stack/go.svg': { width: 24, height: 24 },
	'/images/stack/laravel.svg': { width: 24, height: 24 },
	'/images/stack/nextdotjs.svg': { width: 24, height: 24 },
	'/images/stack/postgresql.svg': { width: 24, height: 24 },
	'/images/stack/prisma.svg': { width: 24, height: 24 },
	'/images/stack/react.svg': { width: 24, height: 24 },
	'/images/stack/redis.svg': { width: 24, height: 24 },
	'/images/stack/tailwindcss.svg': { width: 24, height: 24 },
	'/images/stack/typescript.svg': { width: 24, height: 24 },
	'/images/webkreatif-preview.webp': { width: 280, height: 280 },
	'/images/workflows/helx-workflow.webp': { width: 1600, height: 1000 },
	'/images/workflows/miru-workflow.webp': { width: 1600, height: 1000 },
	'/images/workflows/overtunes-workflow.webp': { width: 1600, height: 1000 },
	'/images/workflows/parleyai-workflow.webp': { width: 1600, height: 1000 },
	'/images/workflows/webkreatif-workflow.webp': { width: 1600, height: 1000 },
};

export function getImageDimensions(src: string): ImageDimensions {
	return imageDimensions[src] ?? { width: 1200, height: 900 };
}
