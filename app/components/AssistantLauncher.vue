<template>
	<button
		ref="button"
		type="button"
		aria-haspopup="dialog"
		class="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:right-6 sm:bottom-6"
		:class="themeClass"
		@click="openPanel"
	>
		<Icon name="lucide:sparkles" size="16" aria-hidden="true" />
		Ask my assistant
	</button>
</template>

<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useAssistantPanel } from '@/composables/useSiteUi'
import { useThemeClasses } from '@/data/theme'

const { isDark } = useThemeClasses()
const assistantPanel = useAssistantPanel()
const button = useTemplateRef<HTMLButtonElement>('button')

// Called without arguments so the click event is never passed in as a question.
const openPanel = () => assistantPanel.open()

const themeClass = computed(() =>
	isDark.value
		? 'border-white bg-white text-black shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:bg-neutral-200 focus-visible:outline-cyan-400'
		: 'border-neutral-900 bg-neutral-900 text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)] hover:bg-neutral-700 focus-visible:outline-cyan-700'
)

defineExpose({ button })
</script>
