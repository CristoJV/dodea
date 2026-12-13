// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://cristojv.github.io',
	base: '/dodea',
	integrations: [
		starlight({
			title: 'Dodea',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/CristoJV/dodea.git' }],
			
			sidebar: [
				{
					label: 'Introducción',
					translations: { en: 'Introduction' },
					items: [
						{ autogenerate: {directory: 'introduction'}}
					],
				},
				{
					label: 'Fundamentos',
					translations: { en: 'Fundamentals' },
					items: [
						{ autogenerate: {directory: 'fundamentals'}}
					]
				}
			],
			locales: {
				root: {
					label: 'Español',
					lang: 'es',
				},
				en: {
					label: 'English',
					lang: 'en',
				}
			},
			customCss: ['./src/styles/dodea.css']
		}),
	],
});
