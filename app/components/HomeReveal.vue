<template>
	<Motion
		:as="as"
		:initial="{ scale: 1.1, opacity: 0, filter: 'blur(20px)' }"
		:animate="{ scale: 1, opacity: 1, filter: 'blur(0px)' }"
		:transition="transition"
	>
		<slot />
	</Motion>
</template>

<script setup lang="ts">
// The home page's blur-in entrance, shared by every home section.
// With prefers-reduced-motion it shows the content at once instead of animating.
const props = withDefaults(defineProps<{ delay?: number; as?: string }>(), {
	delay: 0,
	as: 'div'
})

const prefersReducedMotion =
	import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const transition = prefersReducedMotion ? { duration: 0 } : { duration: 0.6, delay: props.delay }
</script>
