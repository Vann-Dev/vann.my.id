// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.vann.my.id',
	trailingSlash: 'never',
	integrations: [
		react(),
		sitemap({
			filter: (page) => !page.endsWith('/404'),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
