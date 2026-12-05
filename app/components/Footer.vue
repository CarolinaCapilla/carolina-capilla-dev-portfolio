<template>
	<footer class="border-t border-neutral-200 dark:border-neutral-800">
		<!-- The extra bottom space below lg keeps the floating "Ask my assistant" button off the last line. -->
		<div class="mx-auto max-w-5xl px-6 pt-8 pb-24 text-center text-neutral-500 lg:pb-8">
			<p>&copy; {{ new Date().getFullYear() }} Carolina Capilla</p>
			<p
				class="mt-3 flex items-center justify-center gap-2 font-mono text-sm dark:text-neutral-400"
			>
				<NuxtLink
					to="/terminal"
					class="rounded-sm underline-offset-4 hover:underline focus-visible:underline"
					><span aria-hidden="true">&gt;_ </span>terminal<span class="sr-only">
						view</span
					></NuxtLink
				>
				<span class="pointer-coarse:hidden"
					>or <kbd :class="kbdClass">{{ terminalShortcutLabel }}</kbd></span
				>
			</p>
		</div>
	</footer>
</template>

<script setup lang="ts">
import { terminalShortcutLabel } from '@/data/commands'

const kbdClass =
	'rounded-md border border-b-2 border-neutral-300 bg-neutral-100 px-1.5 py-px text-[11px] font-semibold text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800/80 dark:text-neutral-400'
</script>
