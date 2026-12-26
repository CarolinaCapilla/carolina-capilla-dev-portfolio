<template>
	<section class="max-w-5xl mx-auto px-6" aria-labelledby="home-proof-title">
		<h2 id="home-proof-title" class="sr-only">Highlights</h2>
		<HomeReveal :delay="0.5">
			<ul class="grid gap-3.5 md:grid-cols-3">
				<li v-for="item in proof" :key="item.value" class="rounded-xl p-5" :class="cardClass">
					<p class="text-[26px] font-extrabold leading-tight tracking-tight" :class="textClass">
						{{ item.value }}
					</p>
					<p class="mt-0.5 text-[13px]" :class="dimClass">{{ item.label }}</p>
					<p class="mt-2.5 text-sm" :class="textMutedClass">{{ item.detail }}</p>
				</li>
			</ul>
		</HomeReveal>
	</section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import HomeReveal from '@/components/HomeReveal.vue'
import { useThemeClasses } from '@/data/theme'

const { isDark, cardClass, textClass, textMutedClass } = useThemeClasses()

const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))

const proof = [
	{
		value: '2 weeks',
		label: 'CRM integration service, built solo',
		detail:
			'Keeps HubSpot and Salesforce up to date, shows you what will change first and says when something fails. 200+ automated tests.'
	},
	{
		value: 'MCP',
		label: 'Bring your own AI assistant',
		detail:
			"Customers connect ChatGPT or Claude, with limited access. I worked on drafting trainings and on protecting people's own edits."
	},
	{
		value: '40% faster',
		label: 'Moving an app from Vue 2 to Vue 3',
		detail: 'I led the migration at Lenox Park, on an app people were already using.'
	}
]
</script>
