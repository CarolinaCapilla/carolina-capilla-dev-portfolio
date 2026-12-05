<template>
	<article class="mx-auto max-w-5xl px-6 pt-24 pb-24 sm:pt-28" aria-labelledby="case-study-title">
		<nav aria-label="Breadcrumb" class="text-sm" :class="dimClass">
			<ol class="flex flex-wrap items-center gap-x-2 gap-y-1">
				<li>
					<NuxtLink :to="page.backLink.to" :class="[linkClass, 'hover:underline']">
						{{ page.breadcrumb.workLabel }}
					</NuxtLink>
				</li>
				<li aria-hidden="true">/</li>
				<li>{{ page.breadcrumb.context }}</li>
				<li aria-hidden="true">/</li>
				<li aria-current="page" :class="textMutedClass">{{ page.title }}</li>
			</ol>
		</nav>

		<h1
			id="case-study-title"
			class="mt-3 text-[clamp(2rem,4.5vw,2.8rem)] font-extrabold leading-tight tracking-tight break-words"
			:class="textClass"
		>
			{{ page.heading }}
		</h1>
		<p class="mt-3.5 max-w-2xl text-lg" :class="textMutedClass">{{ page.lead }}</p>

		<ul class="mt-5 flex flex-wrap gap-2" role="list" aria-label="Technologies">
			<li v-for="tag in page.tags" :key="tag" :class="[chipClass, 'px-3']">{{ tag }}</li>
		</ul>

		<a
			v-if="page.source"
			:href="page.source.href"
			target="_blank"
			rel="noopener"
			class="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
			:class="linkClass"
		>
			<Icon name="simple-icons:github" size="16" aria-hidden="true" />
			{{ page.source.label }}
		</a>

		<dl class="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
			<div
				v-for="item in page.meta"
				:key="item.label"
				:class="[cardClass, 'rounded-xl px-3.5 py-3']"
			>
				<dt class="text-[11px] font-semibold uppercase tracking-[0.05em]" :class="dimClass">
					{{ item.label }}
				</dt>
				<dd class="mt-1 text-sm break-words" :class="textClass">{{ item.value }}</dd>
			</div>
		</dl>

		<div class="lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10">
			<aside class="hidden lg:block">
				<nav :aria-label="page.tocLabel" class="sticky top-24 mt-11">
					<ul class="border-l text-sm" :class="borderClass" role="list">
						<li v-for="section in sections" :key="section.id">
							<a
								:href="`#${section.id}`"
								class="block px-3.5 py-1.5 transition-colors"
								:class="[linkClass, isDark ? 'hover:text-white' : 'hover:text-neutral-900']"
							>
								{{ section.navLabel }}
							</a>
						</li>
					</ul>
				</nav>
			</aside>

			<div class="min-w-0">
				<section>
					<h2 :id="page.problem.id" :class="h2Class">{{ page.problem.title }}</h2>
					<p v-for="(p, i) in page.problem.paragraphs" :key="i" :class="pClass">{{ p }}</p>
				</section>

				<section>
					<h2 :id="page.approach.id" :class="h2Class">{{ page.approach.title }}</h2>
					<p v-for="(p, i) in page.approach.paragraphs" :key="i" :class="pClass">{{ p }}</p>
				</section>

				<section>
					<h2 :id="page.architecture.id" :class="h2Class">{{ page.architecture.title }}</h2>
					<CaseStudyArchitecture
						:diagram="page.architecture.diagram"
						:caption="page.architecture.caption"
					/>
				</section>

				<section>
					<h2 :id="page.decisions.id" :class="h2Class">{{ page.decisions.title }}</h2>
					<CaseStudyDecisions
						:rows="page.decisions.rows"
						:columns="page.decisions.columns"
						:trade-off-label="page.decisions.tradeOffLabel"
						:labelledby="page.decisions.id"
					/>
				</section>

				<section>
					<h2 :id="page.outcome.id" :class="h2Class">{{ page.outcome.title }}</h2>
					<ul class="mt-3.5 grid gap-3 sm:grid-cols-3" role="list">
						<li
							v-for="stat in page.outcome.stats"
							:key="stat.label"
							:class="[cardClass, 'rounded-xl p-4']"
						>
							<span
								class="block text-[28px] font-extrabold leading-tight tracking-tight"
								:class="textClass"
							>
								{{ stat.value }}
							</span>
							<span class="mt-1 block text-xs break-words" :class="dimClass">{{ stat.label }}</span>
						</li>
					</ul>

					<div v-if="page.outcome.table" :class="[cardClass, 'mt-3.5 rounded-xl px-4 py-3']">
						<table class="w-full border-collapse text-sm">
							<caption class="pb-2 text-left text-xs" :class="dimClass">
								{{
									page.outcome.table.caption
								}}
							</caption>
							<thead>
								<tr>
									<th
										v-for="column in page.outcome.table.columns"
										:key="column"
										scope="col"
										class="border-b py-2 pr-3 text-left align-bottom text-[11px] font-semibold uppercase tracking-[0.05em] last:pr-0"
										:class="[borderClass, dimClass]"
									>
										{{ column }}
									</th>
								</tr>
							</thead>
							<tbody>
								<tr v-for="row in page.outcome.table.rows" :key="row[0]">
									<template v-for="(cell, i) in row" :key="i">
										<th
											v-if="i === 0"
											scope="row"
											class="border-b py-2 pr-3 text-left font-semibold"
											:class="[borderClass, textClass]"
										>
											{{ cell }}
										</th>
										<td
											v-else
											class="border-b py-2 pr-3 tabular-nums last:pr-0"
											:class="[borderClass, textMutedClass]"
										>
											{{ cell }}
										</td>
									</template>
								</tr>
							</tbody>
						</table>
					</div>

					<p v-for="(p, i) in page.outcome.paragraphs" :key="i" :class="pClass">{{ p }}</p>
				</section>

				<section>
					<h2 :id="page.limits.id" :class="h2Class">{{ page.limits.title }}</h2>
					<div
						class="mt-3.5 rounded-xl border px-[18px] py-4"
						:class="isDark ? 'border-amber-900/80 bg-amber-400/5' : 'border-amber-300 bg-amber-50'"
					>
						<ul class="list-disc space-y-1.5 pl-5 text-sm" role="list" :class="textMutedClass">
							<li v-for="item in page.limits.items" :key="item">{{ item }}</li>
						</ul>
					</div>
				</section>

				<p class="mt-10">
					<NuxtLink
						:to="page.backLink.to"
						class="group inline-flex items-center gap-2 rounded-md border px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
						:class="
							isDark
								? 'border-neutral-700 bg-neutral-800/60 text-white hover:bg-neutral-800'
								: 'border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100'
						"
					>
						<Icon
							name="lucide:arrow-left"
							size="16"
							aria-hidden="true"
							class="motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
						/>
						{{ page.backLink.label }}
					</NuxtLink>
				</p>
			</div>
		</div>
	</article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import CaseStudyArchitecture from '@/components/CaseStudyArchitecture.vue'
import CaseStudyDecisions from '@/components/CaseStudyDecisions.vue'
import type { CaseStudyPage } from '@/data/case-studies'
import { useThemeClasses } from '@/data/theme'

const props = defineProps<{ page: CaseStudyPage }>()

const { isDark, cardClass, chipClass, textClass, textMutedClass } = useThemeClasses()

const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))
const borderClass = computed(() => (isDark.value ? 'border-neutral-800' : 'border-neutral-200'))
const linkClass =
	'rounded-sm underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500'
const h2Class = computed(() => [
	'mt-11 scroll-mt-24 text-[22px] font-bold leading-tight tracking-tight',
	textClass.value
])
const pClass = computed(() => ['mt-3', textMutedClass.value])

const sections = computed(() => [
	props.page.problem,
	props.page.approach,
	props.page.architecture,
	props.page.decisions,
	props.page.outcome,
	props.page.limits
])

useSeoMeta({
	title: () => props.page.seo.title,
	ogTitle: () => props.page.seo.title,
	description: () => props.page.seo.description,
	ogDescription: () => props.page.seo.description,
	ogType: 'article',
	ogImage: '/portfolio-home.png',
	twitterCard: 'summary_large_image'
})
</script>
