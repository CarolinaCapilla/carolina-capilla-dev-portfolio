<template>
	<section class="max-w-5xl mx-auto px-6 mt-14 mb-20" aria-labelledby="featured-case-study-title">
		<HomeReveal :delay="0.7">
			<article
				class="group relative grid overflow-hidden rounded-xl transition-colors md:grid-cols-[1.1fr_1fr] has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-cyan-500"
				:class="[cardClass, isDark ? 'hover:border-neutral-700' : 'hover:border-neutral-300']"
			>
				<div class="p-6 sm:p-7">
					<p
						class="text-xs font-semibold uppercase tracking-[0.04em]"
						:class="isDark ? 'text-cyan-400' : 'text-cyan-700'"
					>
						Featured case study
					</p>
					<h2
						id="featured-case-study-title"
						class="mt-2 text-[26px] font-bold leading-tight tracking-tight"
						:class="textClass"
					>
						{{ study.title }}
					</h2>
					<p class="mt-1 text-sm" :class="dimClass">{{ study.context }}</p>
					<p class="mt-3" :class="textMutedClass">{{ study.summary }}</p>

					<ul class="mt-5 grid gap-3 sm:grid-cols-3">
						<li
							v-for="stat in study.stats"
							:key="stat.label"
							class="flex items-baseline gap-3 sm:block"
						>
							<span class="shrink-0 text-xl font-extrabold tracking-tight" :class="textClass">
								{{ stat.value }}
							</span>
							<span class="text-[13px] sm:mt-0.5 sm:block" :class="dimClass">
								{{ stat.label }}
							</span>
						</li>
					</ul>

					<ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
						<li v-for="tag in study.tags" :key="tag" :class="[chipClass, 'px-3']">{{ tag }}</li>
					</ul>

					<NuxtLink
						:to="study.to"
						class="mt-6 inline-flex items-center gap-2 rounded-md border px-4 py-2 text-[15px] font-semibold transition-colors after:absolute after:inset-0 after:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
						:class="
							isDark
								? 'border-white bg-white text-black hover:bg-neutral-200'
								: 'border-black bg-black text-white hover:bg-neutral-800'
						"
					>
						Read the case study<span class="sr-only">: {{ study.title }}</span>
						<Icon
							name="lucide:arrow-right"
							size="16"
							aria-hidden="true"
							class="transition-transform motion-safe:group-hover:translate-x-0.5"
						/>
					</NuxtLink>
				</div>

				<div
					class="grid place-items-center border-t p-5 md:border-l md:border-t-0 bg-linear-to-br"
					:class="
						isDark
							? 'border-neutral-800 from-cyan-400/10 to-blue-500/12'
							: 'border-neutral-200 from-cyan-50 to-blue-50'
					"
				>
					<svg
						viewBox="0 0 320 200"
						class="h-auto w-full max-w-md"
						role="img"
						:aria-labelledby="`${diagramTitleId} ${diagramDescId}`"
					>
						<title :id="diagramTitleId">
							How the CRM integration service connects the platform to HubSpot and Salesforce
						</title>
						<desc :id="diagramDescId">
							The platform sends training data to the sync service, which keeps HubSpot and
							Salesforce in step.
						</desc>
						<g fill="none" :stroke="colours.line" stroke-width="1.5">
							<path d="M92 100h46" />
							<path d="M200 82l28-28" />
							<path d="M200 118l28 28" />
						</g>
						<g font-size="13" font-weight="500" text-anchor="middle">
							<rect
								x="12"
								y="72"
								width="80"
								height="56"
								rx="10"
								:fill="colours.box"
								:stroke="colours.boxStroke"
							/>
							<text x="52" y="104.5" :fill="colours.text">Platform</text>
							<rect
								x="138"
								y="62"
								width="62"
								height="76"
								rx="10"
								:fill="colours.accentBox"
								:stroke="colours.accentStroke"
							/>
							<text x="169" y="96" :fill="colours.accentText">Sync</text>
							<text x="169" y="113" :fill="colours.accentText">service</text>
							<rect
								x="228"
								y="30"
								width="84"
								height="44"
								rx="10"
								:fill="colours.box"
								:stroke="colours.boxStroke"
							/>
							<text x="270" y="56.5" :fill="colours.text">HubSpot</text>
							<rect
								x="228"
								y="126"
								width="84"
								height="44"
								rx="10"
								:fill="colours.box"
								:stroke="colours.boxStroke"
							/>
							<text x="270" y="152.5" :fill="colours.text">Salesforce</text>
						</g>
					</svg>
				</div>
			</article>
		</HomeReveal>
	</section>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import HomeReveal from '@/components/HomeReveal.vue'
import type { CaseStudySummary } from '@/data/case-studies'
import { useThemeClasses } from '@/data/theme'

defineProps<{ study: CaseStudySummary }>()

const { isDark, cardClass, chipClass, textClass, textMutedClass } = useThemeClasses()

const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))

const diagramTitleId = useId()
const diagramDescId = useId()

// Diagram colours per theme; lines and text keep at least 3:1 contrast on the card.
const colours = computed(() =>
	isDark.value
		? {
				line: '#737373',
				box: '#171717',
				boxStroke: '#525252',
				text: '#e5e5e5',
				accentBox: '#0e2a33',
				accentStroke: '#22d3ee',
				accentText: '#e5e5e5'
			}
		: {
				line: '#737373',
				box: '#ffffff',
				boxStroke: '#a3a3a3',
				text: '#262626',
				accentBox: '#ecfeff',
				accentStroke: '#0891b2',
				accentText: '#164e63'
			}
)
</script>
