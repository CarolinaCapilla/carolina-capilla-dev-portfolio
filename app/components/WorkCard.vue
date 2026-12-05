<template>
	<div
		class="group relative overflow-hidden rounded-lg transition-transform md:cursor-default"
		:class="[cardClass, { 'cursor-pointer active:scale-95': isMobile }]"
		@click="handleCardClick"
	>
		<div class="relative h-56 overflow-hidden">
			<img
				:src="project.image"
				:alt="project.title"
				class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
			/>
			<div
				class="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100 focus-within:opacity-100"
				:class="{ 'opacity-100': showOverlay && isMobile }"
			>
				<div v-if="project.to" class="flex flex-col items-center gap-2">
					<NuxtLink
						:to="project.to"
						:class="overlayPillClass"
						:aria-label="`Read the case study: ${project.title}`"
						@click.stop
					>
						<Icon name="lucide:book-open-text" size="18" aria-hidden="true" />
						<span>Read the case study</span>
					</NuxtLink>
					<a
						v-if="project.source"
						:href="project.source"
						target="_blank"
						rel="noopener"
						:class="overlayPillClass"
						@click.stop
					>
						<Icon name="simple-icons:github" size="18" />
						<span>View Source Code</span>
					</a>
				</div>
				<template v-else-if="project.isPortfolio">
					<div class="flex flex-col items-center gap-2 text-white">
						<span class="rounded-full bg-black/70 px-3 py-1.5 text-lg font-semibold">
							You're already here
						</span>
						<template v-if="project.source">
							<a
								:href="project.source"
								target="_blank"
								rel="noopener"
								:class="overlayPillClass"
								@click.stop
							>
								<Icon name="simple-icons:github" size="18" />
								<span>View Source Code</span>
							</a>
						</template>
					</div>
				</template>
				<template v-else>
					<div class="flex flex-col items-center gap-2 text-white">
						<div v-if="project.link" class="flex flex-col items-center gap-2 text-white">
							<a
								:href="project.link"
								target="_blank"
								rel="noopener"
								:class="overlayPillClass"
								@click.stop
							>
								<Icon name="pajamas:live-preview" size="18" />
								<span>Live Demo</span>
							</a>
						</div>
						<div v-if="project.source">
							<a
								:href="project.source"
								target="_blank"
								rel="noopener"
								:class="overlayPillClass"
								@click.stop
							>
								<Icon name="simple-icons:github" size="18" />
								<span>View Source Code</span>
							</a>
						</div>
					</div>
				</template>
			</div>
		</div>
		<div class="p-4">
			<h3 class="text-xl font-semibold" :class="textClass">
				{{ project.title }}
			</h3>
			<p class="text-neutral-700 dark:text-neutral-300 text-sm">
				{{ project.description }}
			</p>
			<div v-if="project.tags?.length" class="mt-3 flex flex-wrap gap-2">
				<span v-for="(tag, i) in project.tags" :key="i" :class="[chipClass, 'px-3 text-sm']">
					<Icon
						v-if="tag.icon"
						:name="tag.icon"
						class="mr-1 inline-block align-[-0.125em]"
						size="16"
					/>
					{{ tag.name }}
				</span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useThemeClasses } from '@/data/theme'
import type { Project } from '@/types/project'

const { textClass, chipClass, cardClass } = useThemeClasses()

// Each overlay link sits on its own dark pill so it stays readable over busy screenshots.
const overlayPillClass =
	'flex items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

defineProps<{
	project: Project
}>()

const showOverlay = ref(false)
const isMobile = ref(false)

function checkMobile() {
	isMobile.value = window.innerWidth < 768 // md breakpoint
}

function handleCardClick() {
	// Only toggle overlay on mobile
	if (isMobile.value) {
		showOverlay.value = !showOverlay.value
	}
}

onMounted(() => {
	checkMobile()
	window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
	window.removeEventListener('resize', checkMobile)
})
</script>
