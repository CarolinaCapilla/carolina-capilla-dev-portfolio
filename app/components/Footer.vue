<template>
	<footer class="border-t border-neutral-200 dark:border-neutral-800">
		<div class="mx-auto max-w-5xl px-6 py-8 text-center text-neutral-500">
			<p>&copy; {{ new Date().getFullYear() }} Carolina Capilla</p>
			<p class="mt-2 text-sm">
				<NuxtLink
					to="/terminal"
					class="rounded-sm underline-offset-4 hover:underline focus-visible:underline dark:text-neutral-400"
					>Try the terminal view</NuxtLink
				>
			</p>
		</div>
	</footer>
</template>
