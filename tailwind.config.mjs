/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				accent: {
					blue: '#007AFF',
					red: '#E31837',
				},
				background: {
					dark: '#121212',
					light: '#FFFFFF',
				}
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
			}
		},
	},
	plugins: [],
}
