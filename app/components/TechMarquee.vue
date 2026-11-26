<template>
	<section class="max-w-5xl mx-auto px-6 mt-14" aria-labelledby="tech-stack-title">
		<HomeReveal :delay="0.6">
			<div class="relative overflow-hidden py-4">
				<h2 id="tech-stack-title" class="text-center text-lg font-semibold mb-6" :class="textClass">
					My tech stack
				</h2>
				<div class="marquee-container">
					<div class="marquee-content">
						<ul
							v-for="i in 2"
							:key="i"
							class="marquee-group"
							:aria-hidden="i === 2 ? 'true' : undefined"
						>
							<li
								v-for="tech in techStack"
								:key="`${i}-${tech.name}`"
								class="tech-item inline-flex items-center gap-3 px-6 py-3 rounded-full border mx-2"
								:class="chipClass"
							>
								<Icon :name="tech.icon" size="24" aria-hidden="true" />
								<span class="text-sm font-medium">{{ tech.name }}</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</HomeReveal>
	</section>
</template>

<script setup lang="ts">
import HomeReveal from '@/components/HomeReveal.vue'
import { useThemeClasses } from '@/data/theme'

const { chipClass, textClass } = useThemeClasses()

// AI and MCP first, then the backend, delivery and frontend tools.
const techStack = [
	{ name: 'Python', icon: 'simple-icons:python' },
	{ name: 'MCP', icon: 'mdi:connection' },
	{ name: 'Claude Code', icon: 'simple-icons:anthropic' },
	{ name: 'OpenAI', icon: 'simple-icons:openai' },
	{ name: 'Laravel', icon: 'simple-icons:laravel' },
	{ name: 'PHP', icon: 'simple-icons:php' },
	{ name: 'GitHub Actions', icon: 'simple-icons:githubactions' },
	{ name: 'Docker', icon: 'simple-icons:docker' },
	{ name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
	{ name: 'Nuxt', icon: 'simple-icons:nuxtdotjs' },
	{ name: 'MySQL', icon: 'simple-icons:mysql' },
	{ name: 'TypeScript', icon: 'simple-icons:typescript' },
	{ name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
	{ name: 'Pinia', icon: 'simple-icons:pinia' },
	{ name: 'JavaScript', icon: 'simple-icons:javascript' },
	{ name: 'Git', icon: 'simple-icons:git' },
	{ name: 'GitHub', icon: 'simple-icons:github' }
]
</script>

<style scoped>
.marquee-container {
	display: flex;
	width: 100%;
}

.marquee-content {
	display: flex;
	animation: scroll 40s linear infinite;
	white-space: nowrap;
}

.marquee-group {
	display: inline-flex;
	align-items: center;
	margin: 0;
	padding: 0;
	list-style: none;
}

@keyframes scroll {
	0% {
		transform: translateX(0);
	}
	100% {
		transform: translateX(-50%);
	}
}

/* Pause animation on hover */
.marquee-content:hover {
	animation-play-state: paused;
}

/* Reduced motion: a static, wrapped list instead of the scrolling strip */
@media (prefers-reduced-motion: reduce) {
	.marquee-content {
		animation: none;
		width: 100%;
		white-space: normal;
	}

	.marquee-group {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		row-gap: 0.75rem;
		width: 100%;
	}

	.marquee-group[aria-hidden='true'] {
		display: none;
	}
}
</style>
