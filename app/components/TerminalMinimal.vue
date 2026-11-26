<template>
	<div class="space-y-10">
		<section aria-labelledby="minimal-about">
			<h2 id="minimal-about" class="mb-3 text-xl font-semibold" :class="textClass">About</h2>
			<div :class="[cardClass, 'space-y-3 rounded-xl p-4 sm:p-5', textMutedClass]">
				<p>
					<strong :class="textClass">{{ person.name }}</strong
					>, {{ person.role }}. Based in {{ person.location }}.
				</p>
				<p v-for="(paragraph, index) in aboutContent.intro.description" :key="index">
					{{ paragraph }}
				</p>
			</div>
		</section>

		<section aria-labelledby="minimal-skills">
			<h2 id="minimal-skills" class="mb-3 text-xl font-semibold" :class="textClass">Skills</h2>
			<ul class="grid gap-3">
				<li
					v-for="skill in aboutContent.technical.skills"
					:key="skill.title"
					:class="[cardClass, 'rounded-xl p-4 sm:p-5', textMutedClass]"
				>
					<strong class="block" :class="textClass">{{ skill.title }}</strong>
					<span v-if="skill.description">{{ skill.description }}</span>
				</li>
			</ul>
		</section>

		<section aria-labelledby="minimal-projects">
			<h2 id="minimal-projects" class="mb-3 text-xl font-semibold" :class="textClass">Projects</h2>
			<ul class="grid gap-3">
				<li :class="[cardClass, 'space-y-2 rounded-xl p-4 sm:p-5', textMutedClass]">
					<strong class="block" :class="textClass">{{ crmCaseStudy.title }}</strong>
					<span class="block text-sm">{{ crmCaseStudy.context }}</span>
					<p>{{ crmCaseStudy.summary }}</p>
					<ul class="space-y-1 text-sm">
						<li v-for="stat in crmCaseStudy.stats" :key="stat.label">
							<strong :class="textClass">{{ stat.value }}</strong> {{ stat.label }}
						</li>
					</ul>
					<NuxtLink :to="crmCaseStudy.to" :class="linkClass">
						Read the case study<span class="sr-only">: {{ crmCaseStudy.title }}</span>
					</NuxtLink>
				</li>
				<li
					v-for="project in otherProjects"
					:key="project.id"
					:class="[cardClass, 'space-y-2 rounded-xl p-4 sm:p-5', textMutedClass]"
				>
					<strong class="block" :class="textClass">{{ project.title }}</strong>
					<p>{{ project.description }}</p>
					<p
						v-if="project.to || project.link || project.source"
						class="flex flex-wrap gap-x-4 gap-y-1"
					>
						<NuxtLink v-if="project.to" :to="project.to" :class="linkClass">
							Read more<span class="sr-only"> about {{ project.title }}</span>
						</NuxtLink>
						<a
							v-if="project.link"
							:href="project.link"
							target="_blank"
							rel="noopener"
							:class="linkClass"
						>
							Live site<span class="sr-only"> for {{ project.title }}</span>
						</a>
						<a
							v-if="project.source"
							:href="project.source"
							target="_blank"
							rel="noopener"
							:class="linkClass"
						>
							Source code<span class="sr-only"> for {{ project.title }}</span>
						</a>
					</p>
				</li>
			</ul>
		</section>

		<section aria-labelledby="minimal-contact">
			<h2 id="minimal-contact" class="mb-3 text-xl font-semibold" :class="textClass">Contact</h2>
			<div :class="[cardClass, 'space-y-3 rounded-xl p-4 sm:p-5', textMutedClass]">
				<p>
					Email:
					<a :href="`mailto:${person.email}`" :class="linkClass">{{ person.email }}</a>
				</p>
				<p class="flex flex-wrap gap-x-4 gap-y-1">
					<a
						v-for="item in otherSocial"
						:key="item.name"
						:href="item.link"
						target="_blank"
						rel="noopener"
						:class="linkClass"
						>{{ item.name }}</a
					>
				</p>
				<p class="flex flex-wrap gap-x-4 gap-y-1">
					<a v-for="cv in cvDownloads" :key="cv.id" :href="cv.href" download :class="linkClass">
						<span class="sr-only">Download </span>{{ cv.label }}
					</a>
				</p>
			</div>
		</section>

		<p class="text-[13px]" :class="dimClass">
			Minimal mode is the same content as a plain page, for screen readers and for anyone in a
			hurry.
		</p>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { aboutContent, cvDownloads, person, social } from '@/data/about'
import { crmCaseStudy } from '@/data/case-studies'
import { otherProjects } from '@/data/terminal'
import { useThemeClasses } from '@/data/theme'

const { isDark, textClass, textMutedClass, cardClass } = useThemeClasses()

const otherSocial = social.filter((item) => !item.link.startsWith('mailto:'))

const linkClass = computed(() => [
	'rounded-sm underline underline-offset-4 [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-2',
	isDark.value
		? 'text-cyan-400 hover:text-cyan-300 focus-visible:outline-cyan-400'
		: 'text-cyan-700 hover:text-cyan-800 focus-visible:outline-cyan-700'
])
const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))
</script>
