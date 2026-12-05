<template>
	<!-- Phones: one row that scrolls sideways, edge to edge, fading where more filters hide. md and up: wrapped rows. -->
	<div
		ref="row"
		class="filter-row relative -mx-6 flex items-center gap-2 overflow-x-auto px-6 py-1 motion-safe:scroll-smooth md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:py-0"
		:data-fade="fade"
		@scroll.passive="updateFade"
	>
		<button
			type="button"
			:class="buttonClass(null)"
			:aria-pressed="selected === null"
			@click="select(null, $event)"
		>
			All
		</button>
		<button
			v-for="(tag, idx) in tags"
			:key="idx"
			type="button"
			:class="buttonClass(tag)"
			:aria-pressed="selected === tag"
			@click="select(tag, $event)"
		>
			{{ tag }}
		</button>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useThemeClasses } from '@/data/theme'
const { chipClass, activeFilterClasses } = useThemeClasses()

const props = defineProps<{ tags: string[]; selected: string | null }>()
const emit = defineEmits(['update:selected'])

const tags = computed(() => props.tags || [])
const selected = computed(() => props.selected ?? null)

const row = ref<HTMLElement | null>(null)
const fade = ref<'left' | 'right' | 'both' | null>(null)

function select(tag: string | null, event: MouseEvent) {
	emit('update:selected', tag)
	centre(event.currentTarget as HTMLElement)
}

// Slide the picked filter to the middle of the row so it stays visible on phones.
function centre(button: HTMLElement) {
	const el = row.value
	if (!el) return
	el.scrollTo({ left: button.offsetLeft - (el.clientWidth - button.offsetWidth) / 2 })
}

function updateFade() {
	const el = row.value
	if (!el) return
	const atStart = el.scrollLeft <= 1
	const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
	if (atStart && atEnd) fade.value = null
	else if (atStart) fade.value = 'right'
	else if (atEnd) fade.value = 'left'
	else fade.value = 'both'
}

function buttonClass(tag: string | null) {
	const base = chipClass.value
	const active = tag === selected.value ? ` ${activeFilterClasses.value} font-semibold` : ''
	return `${base} shrink-0 cursor-pointer px-3 py-1 text-sm${active}`
}

onMounted(() => {
	updateFade()
	window.addEventListener('resize', updateFade)
})

onUnmounted(() => {
	window.removeEventListener('resize', updateFade)
})
</script>

<style scoped>
.filter-row {
	scrollbar-width: none;
}

.filter-row::-webkit-scrollbar {
	display: none;
}

.filter-row[data-fade='right'] {
	mask-image: linear-gradient(to right, #000 calc(100% - 56px), transparent);
}

.filter-row[data-fade='left'] {
	mask-image: linear-gradient(to right, transparent, #000 56px);
}

.filter-row[data-fade='both'] {
	mask-image: linear-gradient(
		to right,
		transparent,
		#000 56px,
		#000 calc(100% - 56px),
		transparent
	);
}
</style>
