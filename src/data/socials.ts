export interface SocialLink {
	label: string;
	handle: string;
	href: string;
}

// Replace the placeholder URLs and handles with your own profiles.
export const socialLinks: SocialLink[] = [
	{
		label: 'LinkedIn',
		handle: '/in/stevanvincent',
		href: 'https://www.linkedin.com/in/stevanvincent/',
	},
	{
		label: 'GitHub',
		handle: '@Vann-Dev',
		href: 'https://github.com/Vann-Dev',
	},
	{
		label: 'Email',
		handle: 'me@vann.my.id',
		href: 'mailto:me@vann.my.id',
	},
];
