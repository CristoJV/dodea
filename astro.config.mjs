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
					items: [
						{ autogenerate: {directory: 'introduction'}}
					],
				},
				{
					label: 'Fundamentos',
					items: [
						{ autogenerate: {directory: 'fundamentals'}}
					]
				}
			],
			locales: {
				root: {
					label: 'Español',
					lang: 'es',
				}
			},
			customCss: ['./src/styles/dodea.css']
		}),
	],
});
