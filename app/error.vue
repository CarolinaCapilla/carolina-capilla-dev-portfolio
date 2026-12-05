<template>
	<div class="min-h-screen app-root text-neutral-900 dark:text-neutral-100 flex flex-col">
		<ColorScheme />
		<Navbar />
		<main class="flex-1">
			<section class="mx-auto max-w-3xl px-4 pt-28 pb-16 sm:px-6">
				<h1 class="text-xl font-bold sm:text-2xl" :class="textClass">{{ copy.heading }}</h1>
				<p class="mt-1 text-sm" :class="textMutedClass">{{ copy.lead }}</p>

				<div
					class="mt-6 rounded-xl border border-[#2a3a3f] bg-[#070b0c] px-4 py-4 font-mono text-[13px] leading-[1.6] text-[#b8d4da] sm:px-[18px] sm:text-sm"
					:class="
						isDark
							? 'shadow-[0_20px_60px_rgba(0,0,0,0.55)]'
							: 'shadow-[0_20px_50px_rgba(0,0,0,0.18)]'
					"
				>
					<p class="[overflow-wrap:anywhere]">
						<span class="text-green-400">{{ promptUser }}</span
						><span class="text-[#6b8790]">:~$ </span><span class="text-white">cd {{ path }}</span>
					</p>
					<p class="text-amber-200 [overflow-wrap:anywhere]">{{ copy.shell }}</p>
					<p>
						<span class="text-green-400">{{ promptUser }}</span
						><span class="text-[#6b8790]">:~$ </span><span class="cursor" aria-hidden="true" />
					</p>
				</div>

				<div role="group" aria-label="Where to next" class="mt-4 flex flex-wrap gap-2">
					<button
						type="button"
						class="min-h-10 cursor-pointer rounded-full border px-4 font-mono text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
						:class="chipButtonClass"
						@click="leave('/')"
					>
						cd ~<span class="sr-only"> (home page)</span>
					</button>
					<button
						type="button"
						class="min-h-10 cursor-pointer rounded-full border px-4 font-mono text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
						:class="chipButtonClass"
						@click="leave('/terminal')"
					>
						open terminal<span class="sr-only"> view</span>
					</button>
				</div>
			</section>
		</main>
		<Footer />
		<CommandPalette />
		<AssistantPanel />
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'
import { promptUser } from '@/data/terminal'
import { useThemeClasses } from '@/data/theme'

// Replaces app.vue when a page is missing or fails, so it brings the site's own frame with it.
const props = defineProps<{ error: NuxtError }>()

const route = useRoute()
const { isDark, textClass, textMutedClass } = useThemeClasses()

const path = computed(() => route.path)
const notFound = computed(() => props.error.statusCode === 404)

const copy = computed(() =>
	notFound.value
		? {
				heading: 'Page not found',
				lead: 'There is nothing at this address. The shell agrees.',
				shell: `bash: cd: ${path.value}: No such file or directory`
			}
		: {
				heading: 'Something went wrong',
				lead: 'This page could not load. Try again in a moment.',
				shell: `bash: ${path.value}: error ${props.error.statusCode}`
			}
)

useSeoMeta({
	title: () => `${copy.value.heading} - Carolina Capilla`,
	robots: 'noindex'
})

const chipButtonClass = computed(() =>
	isDark.value
		? 'border-neutral-700 bg-neutral-800/60 text-neutral-100 hover:bg-neutral-700/70'
		: 'border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100'
)

function leave(to: string) {
	void clearError({ redirect: to })
}
</script>

<style scoped>
.cursor {
	display: inline-block;
	width: 0.6em;
	height: 1.1em;
	vertical-align: text-bottom;
	background: #22d3ee;
	animation: blink 1s steps(1) infinite;
}

@keyframes blink {
	50% {
		opacity: 0;
	}
}

@media (prefers-reduced-motion: reduce) {
	.cursor {
		animation: none;
	}
}
</style>
