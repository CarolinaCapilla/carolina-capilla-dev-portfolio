import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	css: ['~/assets/css/main.css'],
	vite: {
		plugins: [tailwindcss()]
	},
	modules: ['@nuxt/icon', '@nuxtjs/color-mode', '@nuxt/eslint', '@vueuse/nuxt', 'motion-v/nuxt'],
	colorMode: {
		classSuffix: '',
		preference: 'dark',
		fallback: 'dark'
	},
	routeRules: {
		// A note for anyone who reads the response headers.
		'/**': { headers: { 'X-Shell': 'try /terminal in a browser, or curl this address' } }
	},
	runtimeConfig: {
		public: {
			// Assistant API base URL, set with NUXT_PUBLIC_ASSISTANT_API_URL. Empty means demo answers.
			assistantApiUrl: ''
		}
	}
})
