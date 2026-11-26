<template>
	<section class="max-w-5xl mx-auto px-6 pt-24 pb-10 text-center">
		<HomeReveal :delay="0.1">
			<p class="text-sm font-semibold" :class="isDark ? 'text-cyan-400' : 'text-cyan-700'">
				Hi, I'm {{ person.name }}
			</p>
		</HomeReveal>

		<HomeReveal :delay="0.2">
			<h1
				class="mx-auto mt-3 max-w-[18ch] text-balance text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-[1.15] tracking-tight"
				:class="textClass"
			>
				I build the backends and integrations that connect AI to real products: MCP, CRM syncs and
				agents.
			</h1>
		</HomeReveal>

		<HomeReveal :delay="0.3">
			<p class="mx-auto mt-5 max-w-2xl text-lg" :class="textMutedClass">
				5+ years shipping Laravel and Vue. At ICEF I worked on the MCP integration and the knowledge
				graph behind an AI assistant, and built a CRM integration service from scratch.
			</p>
		</HomeReveal>

		<HomeReveal :delay="0.4">
			<div class="mt-7 flex flex-wrap justify-center gap-3">
				<NuxtLink :to="crmCaseStudy.to" :class="[buttonBase, primaryClass]">
					Read the ICEF case study
					<Icon name="lucide:arrow-right" size="16" aria-hidden="true" />
				</NuxtLink>
				<button type="button" :class="[buttonBase, ghostClass]" @click="openAssistant">
					<Icon name="lucide:sparkles" size="16" aria-hidden="true" />
					Ask my assistant
				</button>
				<a
					v-for="cv in cvDownloads"
					:key="cv.id"
					:href="cv.href"
					download
					:class="[buttonBase, ghostClass]"
				>
					<Icon name="lucide:download" size="16" aria-hidden="true" />
					<span><span class="sr-only">Download </span>{{ cv.label }}</span>
				</a>
				<button type="button" :class="[buttonBase, ghostClass]" @click="showContact = true">
					<Icon name="lucide:mail" size="16" aria-hidden="true" />
					Contact
				</button>
			</div>
			<p class="mt-4 text-[13px]" :class="dimClass">
				Two CVs: AI and Full-Stack, AI and Backend. Open to roles in Madrid, hybrid or remote.
			</p>
		</HomeReveal>
	</section>
	<ContactModal :open="showContact" @update:open="(v: boolean) => (showContact = v)" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import ContactModal from '@/components/ContactModal.vue'
import HomeReveal from '@/components/HomeReveal.vue'
import { useAssistantPanel } from '@/composables/useSiteUi'
import { cvDownloads, person } from '@/data/about'
import { crmCaseStudy } from '@/data/case-studies'
import { useThemeClasses } from '@/data/theme'

const { isDark, textClass, textMutedClass } = useThemeClasses()
const assistantPanel = useAssistantPanel()

const showContact = ref(false)

// Called without arguments so the click event is never passed in as a question.
const openAssistant = () => assistantPanel.open()

const buttonBase =
	'inline-flex items-center gap-2 rounded-md border px-4 py-2 text-[15px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500'

const primaryClass = computed(() =>
	isDark.value
		? 'border-white bg-white font-semibold text-black hover:bg-neutral-200'
		: 'border-black bg-black font-semibold text-white hover:bg-neutral-800'
)

const ghostClass = computed(() =>
	isDark.value
		? 'border-neutral-700 bg-neutral-800/60 font-medium text-white hover:bg-neutral-800'
		: 'border-black bg-white font-medium text-black hover:bg-neutral-50'
)

const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))
</script>
