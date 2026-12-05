<template>
	<section class="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6">
		<div class="mb-4 flex flex-wrap items-center justify-between gap-3">
			<div class="min-w-0">
				<h1 class="text-xl font-bold sm:text-2xl" :class="textClass">Terminal view</h1>
				<p class="text-sm" :class="textMutedClass">
					An optional way to explore. The normal site stays the default.
				</p>
			</div>
			<div
				role="group"
				aria-label="View mode"
				class="inline-flex rounded-full border p-[3px]"
				:class="isDark ? 'border-neutral-700 bg-neutral-950/80' : 'border-neutral-300 bg-white'"
			>
				<button
					v-for="option in modes"
					:key="option.value"
					type="button"
					class="cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
					:class="modeButtonClass(option.value)"
					:aria-pressed="mode === option.value"
					@click="setMode(option.value)"
				>
					{{ option.label }}
				</button>
			</div>
		</div>

		<TerminalWindow
			v-show="mode === 'terminal'"
			ref="terminalRef"
			:active="modeReady && mode === 'terminal'"
		/>
		<TerminalMinimal v-if="mode === 'minimal'" />
	</section>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import TerminalMinimal from '@/components/TerminalMinimal.vue'
import TerminalWindow from '@/components/TerminalWindow.vue'
import { useThemeClasses } from '@/data/theme'

type ViewMode = 'terminal' | 'minimal'

// The floating "Ask my assistant" button would cover the command chips on small phones. The
// terminal's ask command and the command palette still open the assistant here.
definePageMeta({ hideAssistantLauncher: true })

const title = 'Terminal - Carolina Capilla'
const description =
	'An optional terminal view of the portfolio: type commands to read about my work, projects and CV.'

useSeoMeta({
	title,
	ogTitle: title,
	description,
	ogDescription: description,
	ogImage: '/portfolio-home.png',
	twitterCard: 'summary_large_image'
})

const MODE_KEY = 'cc-terminal-mode'
const modes: { value: ViewMode; label: string }[] = [
	{ value: 'terminal', label: 'Terminal' },
	{ value: 'minimal', label: 'Minimal' }
]

const { isDark, textClass, textMutedClass } = useThemeClasses()

const mode = ref<ViewMode>('terminal')
const modeReady = ref(false)
const terminalRef = ref<InstanceType<typeof TerminalWindow> | null>(null)

const modeButtonClass = (value: ViewMode) => {
	if (mode.value === value) {
		return isDark.value
			? 'bg-white font-semibold text-black'
			: 'bg-neutral-900 font-semibold text-white'
	}
	return isDark.value
		? 'text-neutral-300 hover:bg-neutral-800'
		: 'text-neutral-700 hover:bg-neutral-100'
}

async function setMode(value: ViewMode) {
	mode.value = value
	try {
		window.localStorage.setItem(MODE_KEY, value)
	} catch {
		// Storage can be blocked; the choice then lasts for this visit only.
	}
	if (value === 'terminal') {
		await nextTick()
		terminalRef.value?.focusInput()
	}
}

onMounted(() => {
	try {
		if (window.localStorage.getItem(MODE_KEY) === 'minimal') mode.value = 'minimal'
	} catch {
		// Storage can be blocked; fall back to the terminal.
	}
	modeReady.value = true
})
</script>
