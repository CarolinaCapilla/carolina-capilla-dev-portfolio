<template>
	<figure :class="[cardClass, 'mt-3.5 rounded-xl p-4 sm:p-[18px]']">
		<p
			v-if="isScrollable"
			:id="hintId"
			class="mb-2 flex items-center gap-1.5 text-xs"
			:class="dimClass"
		>
			<Icon name="lucide:move-horizontal" size="14" aria-hidden="true" />
			{{ diagram.scrollHint }}
		</p>
		<!-- On narrow screens the diagram keeps a readable size and scrolls inside this box -->
		<div
			ref="scroller"
			class="overflow-x-auto rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
			:tabindex="isScrollable ? 0 : undefined"
			:role="isScrollable ? 'region' : undefined"
			:aria-label="isScrollable ? diagram.title : undefined"
			:aria-describedby="isScrollable ? hintId : undefined"
		>
			<svg
				:viewBox="`0 0 760 ${layout.height}`"
				class="block h-auto w-full min-w-[680px]"
				role="img"
				:aria-labelledby="titleId"
				:aria-describedby="descId"
			>
				<title :id="titleId">{{ diagram.title }}</title>
				<desc :id="descId">{{ diagram.description }}</desc>
				<defs>
					<marker
						:id="markerId"
						viewBox="0 0 10 10"
						refX="8"
						refY="5"
						markerWidth="7"
						markerHeight="7"
						orient="auto"
					>
						<path d="M0 0L10 5L0 10z" class="fill-neutral-500" />
					</marker>
				</defs>

				<!-- Arrows -->
				<g
					class="stroke-neutral-500"
					stroke-width="1.5"
					fill="none"
					:marker-end="`url(#${markerId})`"
				>
					<path d="M184 110H256" />
					<path d="M500 84L600 70" />
					<path d="M500 168L600 182" />
					<path :d="`M380 ${layout.serviceBottom}V${layout.monitoringY - 4}`" />
				</g>
				<g font-size="12" class="fill-neutral-600 dark:fill-neutral-400">
					<text x="220" y="101" text-anchor="middle">{{ diagram.eventsLabel }}</text>
					<text x="506" y="62">{{ diagram.targets[0].label }}</text>
					<text x="506" y="198">{{ diagram.targets[1].label }}</text>
				</g>

				<!-- Training platform -->
				<rect
					x="8"
					y="62"
					width="176"
					height="96"
					rx="12"
					class="fill-white stroke-neutral-400 dark:fill-neutral-900 dark:stroke-neutral-600"
				/>
				<g text-anchor="middle" font-size="13">
					<text
						x="96"
						y="96"
						font-size="14"
						font-weight="600"
						class="fill-neutral-800 dark:fill-neutral-200"
					>
						{{ diagram.platform.title }}
					</text>
					<text
						v-for="(line, i) in diagram.platform.lines"
						:key="line"
						x="96"
						:y="118 + i * 20"
						class="fill-neutral-600 dark:fill-neutral-400"
					>
						{{ line }}
					</text>
				</g>

				<!-- Integration service -->
				<rect
					x="260"
					y="14"
					width="240"
					:height="layout.serviceBottom - 14"
					rx="14"
					class="fill-cyan-50 stroke-cyan-600 dark:fill-[#0e2a33] dark:stroke-cyan-400"
				/>
				<text
					x="380"
					y="42"
					text-anchor="middle"
					font-size="14"
					font-weight="600"
					class="fill-cyan-950 dark:fill-neutral-100"
				>
					{{ diagram.service.title }}
				</text>
				<g v-for="(part, i) in diagram.service.modules" :key="part">
					<rect
						x="280"
						:y="58 + i * 42"
						width="200"
						height="34"
						rx="8"
						class="fill-white stroke-cyan-300 dark:fill-[#12333d] dark:stroke-[#2a6070]"
					/>
					<text
						x="380"
						:y="80 + i * 42"
						text-anchor="middle"
						font-size="13"
						class="fill-neutral-800 dark:fill-neutral-200"
					>
						{{ part }}
					</text>
				</g>

				<!-- Targets on the right, with an optional second line -->
				<g v-for="(target, i) in diagram.targets" :key="target.title">
					<rect
						x="604"
						:y="34 + i * 118"
						width="148"
						height="64"
						rx="12"
						class="fill-white stroke-neutral-400 dark:fill-neutral-900 dark:stroke-neutral-600"
					/>
					<text
						x="678"
						:y="(target.detail ? 62 : 71) + i * 118"
						text-anchor="middle"
						font-size="14"
						font-weight="600"
						class="fill-neutral-800 dark:fill-neutral-200"
					>
						{{ target.title }}
					</text>
					<text
						v-if="target.detail"
						x="678"
						:y="81 + i * 118"
						text-anchor="middle"
						font-size="12"
						class="fill-neutral-600 dark:fill-neutral-400"
					>
						{{ target.detail }}
					</text>
				</g>

				<!-- Staff monitoring -->
				<rect
					x="280"
					:y="layout.monitoringY"
					width="200"
					height="40"
					rx="10"
					class="fill-white stroke-neutral-400 dark:fill-neutral-900 dark:stroke-neutral-600"
				/>
				<text
					x="380"
					:y="layout.monitoringY + 25"
					text-anchor="middle"
					font-size="13"
					class="fill-neutral-600 dark:fill-neutral-400"
				>
					{{ diagram.monitoring }}
				</text>
			</svg>
		</div>
		<figcaption class="mt-2.5 text-xs" :class="dimClass">{{ caption }}</figcaption>
	</figure>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import type { CaseStudyDiagram } from '@/data/case-studies'
import { useThemeClasses } from '@/data/theme'

const props = defineProps<{ diagram: CaseStudyDiagram; caption: string }>()

const { isDark, cardClass } = useThemeClasses()
const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))

const titleId = useId()
const descId = useId()
const hintId = useId()
const markerId = useId()

// The service box grows with its module list; the monitoring box sits below it.
const layout = computed(() => {
	const serviceBottom = 52 + props.diagram.service.modules.length * 42 + 14
	const monitoringY = serviceBottom + 32
	return { serviceBottom, monitoringY, height: monitoringY + 48 }
})

// Only a box that actually scrolls gets a tab stop and the scroll hint.
const scroller = ref<HTMLElement | null>(null)
const isScrollable = ref(false)
let observer: ResizeObserver | undefined

function measure() {
	const el = scroller.value
	if (el) isScrollable.value = el.scrollWidth > el.clientWidth + 1
}

onMounted(() => {
	measure()
	if (typeof ResizeObserver !== 'undefined' && scroller.value) {
		observer = new ResizeObserver(measure)
		observer.observe(scroller.value)
	}
})

onBeforeUnmount(() => observer?.disconnect())
</script>
