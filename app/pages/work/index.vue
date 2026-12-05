<template>
	<section class="max-w-5xl mx-auto px-6 pt-24 pb-18">
		<!-- <h2 class="text-3xl font-bold text-neutral-900 dark:text-white mb-6">My Work</h2> -->
		<ProjectFilters
			:tags="tags"
			:selected="selectedTag"
			@update:selected="(t) => (selectedTag = t)"
		/>

		<div class="mt-8">
			<WorkGrid :projects="filteredProjects" />
		</div>
	</section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { projects } from '@/data/work'
import WorkGrid from '@/components/WorkGrid.vue'
import ProjectFilters from '@/components/ProjectFilters.vue'

useSeoMeta({
	title: 'Work - Carolina Capilla',
	ogTitle: 'Work - Carolina Capilla',
	description:
		'Case studies and projects by Carolina Capilla: a CRM integration service, an evaluated portfolio assistant, and AI agent projects with OpenAI and MCP.',
	ogDescription:
		'Case studies and projects by Carolina Capilla: a CRM integration service, an evaluated portfolio assistant, and AI agent projects with OpenAI and MCP.',
	ogImage: '/portfolio-home.png',
	twitterCard: 'summary_large_image'
})

const selectedTag = ref<string | null>(null)

const tags = Array.from(new Set(projects.flatMap((p) => p.tags?.map((t) => t.name) || [])))

const filteredProjects = computed(() => {
	if (!selectedTag.value) return projects
	return projects.filter((p) => p.tags?.some((t) => t.name === selectedTag.value))
})
</script>
