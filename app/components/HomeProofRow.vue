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
			'HubSpot and Salesforce sync with a preview step, rate-limit pauses and failure alerts. 200+ automated tests.'
	},
	{
		value: 'MCP',
		label: 'Customers connect ChatGPT or Claude',
		detail:
			"Consent-based, limited access. Worked on chatbots that draft trainings and safeguards that protect people's edits."
	},
	{
		value: '7 agents',
		label: 'AI-assisted development workflow',
		detail:
			'Plan, review, build and test every ticket with human approval at key steps and a shared knowledge base.'
	}
]
</script>
