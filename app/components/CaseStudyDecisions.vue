<template>
	<div class="mt-3.5">
		<!-- Wide screens: a table -->
		<table class="hidden w-full border-collapse text-sm md:table" :aria-labelledby="labelledby">
			<thead>
				<tr>
					<th
						v-for="heading in [columns.decision, columns.why]"
						:key="heading"
						scope="col"
						class="border-b px-3.5 py-3 text-left align-top text-[11px] font-semibold uppercase tracking-[0.05em]"
						:class="[borderClass, dimClass]"
					>
						{{ heading }}
					</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="row in rows" :key="row.decision">
					<th
						scope="row"
						class="w-[28%] border-b px-3.5 py-3 text-left align-top font-semibold"
						:class="[borderClass, textClass]"
					>
						{{ row.decision }}
					</th>
					<td class="border-b px-3.5 py-3 align-top" :class="[borderClass, textMutedClass]">
						{{ row.why }}
						<template v-if="row.tradeOff">
							<span class="font-medium" :class="textClass">{{ tradeOffLabel }}</span>
							{{ row.tradeOff }}
						</template>
					</td>
				</tr>
			</tbody>
		</table>

		<!-- Narrow screens: one card per decision -->
		<ul class="space-y-3 md:hidden" role="list" :aria-labelledby="labelledby">
			<li v-for="row in rows" :key="row.decision" :class="[cardClass, 'rounded-xl p-4']">
				<h3 class="font-semibold break-words" :class="textClass">{{ row.decision }}</h3>
				<p class="mt-1.5 text-sm break-words" :class="textMutedClass">{{ row.why }}</p>
				<p v-if="row.tradeOff" class="mt-2 text-sm break-words" :class="textMutedClass">
					<span class="font-medium" :class="textClass">{{ tradeOffLabel }}</span>
					{{ row.tradeOff }}
				</p>
			</li>
		</ul>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CaseStudyDecision } from '@/data/case-studies'
import { useThemeClasses } from '@/data/theme'

defineProps<{
	rows: CaseStudyDecision[]
	columns: { decision: string; why: string }
	tradeOffLabel: string
	labelledby: string
}>()

const { isDark, cardClass, textClass, textMutedClass } = useThemeClasses()
const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))
const borderClass = computed(() => (isDark.value ? 'border-neutral-800' : 'border-neutral-200'))
</script>
