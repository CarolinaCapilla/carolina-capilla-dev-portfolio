<template>
	<Dialog :open="isOpen" class="relative z-[100]" @close="palette.close">
		<div class="fixed inset-0 backdrop-blur-[3px]" :class="ui.backdrop" aria-hidden="true" />

		<div class="fixed inset-0 flex items-start justify-center px-4 pt-[14vh]">
			<DialogPanel
				class="w-full max-w-[620px] overflow-hidden rounded-[14px] border"
				:class="ui.panel"
				@keydown.capture="onPanelKeydown"
				@blur.capture="onPanelBlur"
			>
				<DialogTitle class="sr-only">Command palette</DialogTitle>

				<Combobox @update:model-value="onSelect">
					<ComboboxInput
						class="w-full border-0 border-b bg-transparent px-[18px] py-4 text-base outline-none"
						:class="ui.input"
						placeholder="Type a command or search"
						aria-label="Search commands"
						autocomplete="off"
						@change="onQueryChange"
						@focus="openList"
					/>

					<p v-if="!showGroups && !matches.length" class="px-[18px] pt-3 text-sm" :class="ui.hint">
						No commands match.
					</p>

					<ComboboxOptions static class="max-h-[min(380px,55dvh)] overflow-y-auto p-2">
						<template v-if="showGroups">
							<li v-for="group in groups" :key="group.id" role="presentation">
								<div
									:id="group.id"
									class="px-2.5 pb-1 pt-2.5 text-[11px] uppercase tracking-[0.06em]"
									:class="ui.hint"
									aria-hidden="true"
								>
									{{ group.name }}
								</div>
								<ul role="group" :aria-labelledby="group.id">
									<ComboboxOption
										v-for="command in group.commands"
										:key="command.id"
										v-slot="{ active }"
										:value="command"
										as="template"
									>
										<li :class="[itemClass, active ? ui.itemActive : ui.item]">
											<span class="min-w-0 [overflow-wrap:anywhere]">{{ command.title }}</span>
											<span class="flex shrink-0 items-center gap-2 text-xs" :class="ui.hint">
												<kbd
													v-if="command.shortcut"
													class="pointer-coarse:hidden"
													:class="kbdClass"
													>{{ command.shortcut }}</kbd
												>
												{{ command.hint }}
											</span>
										</li>
									</ComboboxOption>
								</ul>
							</li>
						</template>

						<template v-else>
							<ComboboxOption
								v-for="command in flatResults"
								:key="command.id"
								v-slot="{ active }"
								:value="command"
								as="template"
							>
								<li :class="[itemClass, active ? ui.itemActive : ui.item]">
									<span class="min-w-0 [overflow-wrap:anywhere]">{{ command.title }}</span>
									<span class="flex shrink-0 items-center gap-2 text-xs" :class="ui.hint">
										<kbd v-if="command.shortcut" class="pointer-coarse:hidden" :class="kbdClass">{{
											command.shortcut
										}}</kbd>
										{{ command.hint }}
									</span>
								</li>
							</ComboboxOption>
						</template>
					</ComboboxOptions>
				</Combobox>

				<div
					class="flex flex-wrap gap-x-3.5 gap-y-1 border-t px-3.5 py-[9px] text-xs"
					:class="ui.footer"
				>
					<span><kbd :class="kbdClass">Up</kbd> <kbd :class="kbdClass">Down</kbd> move</span>
					<span><kbd :class="kbdClass">Enter</kbd> run</span>
					<span><kbd :class="kbdClass">Esc</kbd> close</span>
				</div>
			</DialogPanel>
		</div>
	</Dialog>

	<ClientOnly>
		<div
			role="status"
			class="pointer-events-none fixed bottom-6 left-1/2 z-[200] w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-[10px] px-4 py-2.5 text-center text-sm font-semibold transition duration-200 ease-out motion-reduce:translate-y-0 motion-reduce:transition-none"
			:class="[ui.toast, toastVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0']"
		>
			{{ toastMessage }}
		</div>
	</ClientOnly>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import {
	Combobox,
	ComboboxInput,
	ComboboxOption,
	ComboboxOptions,
	Dialog,
	DialogPanel,
	DialogTitle
} from '@headlessui/vue'
import { navigateTo } from '#imports'
import { useAssistantPanel, useCommandPalette } from '@/composables/useSiteUi'
import { characterSheet, cvDownload, person, social } from '@/data/about'
import { assistantCaseStudy, crmCaseStudy } from '@/data/case-studies'
import {
	commandGroups,
	isApplePlatform,
	scoreCommand,
	terminalShortcutLabel,
	type Command
} from '@/data/commands'
import { useThemeClasses } from '@/data/theme'

const palette = useCommandPalette()
const { isOpen } = palette
const assistant = useAssistantPanel()
const { isDark, toggleTheme } = useThemeClasses()
const idPrefix = useId()

const goTo =
	(to: string): Command['run'] =>
	() => {
		void navigateTo(to)
	}

const commands: Command[] = [
	{
		id: 'go-home',
		group: 'Go to',
		title: 'Home',
		hint: 'Page',
		keywords: ['start'],
		run: goTo('/')
	},
	{
		id: 'go-about',
		group: 'Go to',
		title: 'About',
		hint: 'Page',
		keywords: ['experience', 'skills', 'studies', 'profile'],
		run: goTo('/about')
	},
	{
		id: 'go-work',
		group: 'Go to',
		title: 'Work',
		hint: 'Page',
		keywords: ['projects', 'portfolio'],
		run: goTo('/work')
	},
	{
		id: 'go-case-study',
		group: 'Go to',
		title: crmCaseStudy.title,
		hint: 'Case study',
		keywords: ['case study', 'icef', 'hubspot', 'salesforce'],
		run: goTo(crmCaseStudy.to)
	},
	{
		id: 'go-assistant-case-study',
		group: 'Go to',
		title: assistantCaseStudy.title,
		hint: 'Case study',
		keywords: ['case study', 'ai', 'rag', 'evaluation', 'chat'],
		run: goTo(assistantCaseStudy.to)
	},
	{
		id: 'go-terminal',
		group: 'Go to',
		title: 'Terminal view',
		hint: 'View',
		keywords: ['cli', 'shell', 'command line'],
		shortcut: terminalShortcutLabel,
		run: goTo('/terminal')
	},
	{
		id: 'ask',
		group: 'Actions',
		title: 'Ask the assistant',
		hint: 'Opens chat',
		keywords: ['chat', 'ai', 'question', 'help'],
		deferred: true,
		run: () => {
			assistant.open()
		}
	},
	{
		id: 'download-cv',
		group: 'Actions',
		title: cvDownload.label,
		hint: 'PDF',
		keywords: ['cv', 'resume', 'pdf'],
		run: () => {
			downloadFile(cvDownload.href)
			return 'Downloading CV'
		}
	},
	{
		id: 'copy-email',
		group: 'Actions',
		title: 'Copy email address',
		hint: 'Clipboard',
		keywords: ['contact', 'mail'],
		run: () => copyEmail()
	},
	{
		id: 'toggle-theme',
		group: 'Actions',
		title: 'Toggle light and dark theme',
		hint: 'Theme',
		keywords: ['mode', 'colour', 'color'],
		run: () => {
			const next = isDark.value ? 'light' : 'dark'
			toggleTheme()
			return `Switched to the ${next} theme`
		}
	},
	...social
		.filter((link) => link.name === 'GitHub' || link.name === 'LinkedIn')
		.map(
			(link): Command => ({
				id: `open-${link.name.toLowerCase()}`,
				group: 'Links',
				title: `Open ${link.name}`,
				hint: 'New tab',
				keywords: ['profile', 'social', 'external'],
				run: () => {
					window.open(link.link, '_blank', 'noopener,noreferrer')
				}
			})
		),
	{
		id: 'open-character-sheet',
		group: 'Links',
		title: 'Open character sheet',
		hint: 'New tab',
		keywords: ['game', 'rpg', 'skills', 'nyaskoka', 'external'],
		run: () => {
			window.open(characterSheet.link, '_blank', 'noopener,noreferrer')
		}
	}
]

const groups = commandGroups.map((name, index) => ({
	name,
	id: `${idPrefix}-group-${index}`,
	commands: commands.filter((command) => command.group === name)
}))

// Filtering
const query = ref('')
const normalisedQuery = computed(() => query.value.trim().toLowerCase())
const showGroups = computed(() => !normalisedQuery.value)

const matches = computed(() =>
	commands
		.map((command) => ({ command, score: scoreCommand(command, normalisedQuery.value) }))
		.filter((result) => result.score > 0)
		.sort((a, b) => b.score - a.score)
		.map((result) => result.command)
)

const flatResults = computed((): Command[] => {
	if (matches.value.length) return matches.value
	const question = query.value.trim()
	return [
		{
			id: 'ask-query',
			group: 'Actions',
			title: `Ask the assistant: ${question}`,
			hint: 'Opens chat',
			deferred: true,
			run: () => {
				assistant.open(question)
			}
		}
	]
})

function onQueryChange(event: Event) {
	query.value = (event.target as HTMLInputElement).value
}

// Headless UI 1.7 ignores the Combobox `immediate` prop, so the list would start closed with no
// active option and Enter would do nothing until an arrow key. The input's own input event opens
// it with the first option active, as in the mockup.
function openList(event: FocusEvent) {
	event.target?.dispatchEvent(new Event('input', { bubbles: true }))
}

// Running a command
let returnFocusTo: HTMLElement | null = null
let pending: { command: Command; result?: ReturnType<Command['run']> } | null = null

function onSelect(command: Command | null) {
	// Backstop for onPanelBlur: nothing runs once the palette has closed.
	if (!command || !isOpen.value) return
	pending = command.deferred ? { command } : { command, result: command.run() }
	palette.close()
}

watch(isOpen, (open) => {
	if (!import.meta.client) return
	if (open) {
		pending = null
		returnFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null
	} else {
		void afterClose()
	}
})

async function afterClose() {
	query.value = ''
	const job = pending
	pending = null
	const viaKeyboard = openedWithKeyboard
	openedWithKeyboard = false
	await nextTick()
	await restoreFocus(returnFocusTo)
	returnFocusTo = null
	const message = job ? await (job.command.deferred ? job.command.run() : job.result) : undefined
	if (message) void showToast(message)
	else if (viaKeyboard) showTerminalTipOnce()
}

// Visitors who open the palette from the keyboard are told once about the terminal shortcut.
const TERMINAL_TIP_KEY = 'cc-terminal-tip-shown'

function showTerminalTipOnce() {
	try {
		if (window.localStorage.getItem(TERMINAL_TIP_KEY)) return
		window.localStorage.setItem(TERMINAL_TIP_KEY, '1')
	} catch {
		return // Storage blocked: better no tip than the same tip on every visit.
	}
	void showToast(`Tip: ${terminalShortcutLabel} opens the terminal view from any page`)
}

// Headless UI keeps the rest of the page inert until the dialog unmounts, so focus can take a
// frame or two to land on the opener. Resolves once it has, or after a few frames.
function restoreFocus(target: HTMLElement | null): Promise<void> {
	return new Promise((resolve) => {
		let framesLeft = 10
		const attempt = () => {
			if (!target || !target.isConnected) return resolve()
			target.focus({ preventScroll: true })
			if (document.activeElement === target || framesLeft-- <= 0) return resolve()
			requestAnimationFrame(attempt)
		}
		attempt()
	})
}

// Headless UI's combobox swallows the first Esc and selects the active option on Tab.
// In the palette, Esc closes it in one press and Tab does nothing.
function onPanelKeydown(event: KeyboardEvent) {
	if (event.key !== 'Escape' && event.key !== 'Tab') return
	event.preventDefault()
	event.stopPropagation()
	if (event.key === 'Escape') palette.close()
}

// Headless UI's combobox also selects the highlighted option whenever the search box loses focus:
// on Esc, a backdrop click or a switch to another app, which ran Home. Only Enter or a click should
// run a command, so the input's blur stops here, in the capture phase, before it reaches the input.
function onPanelBlur(event: FocusEvent) {
	if (event.target instanceof HTMLInputElement) event.stopPropagation()
}

function downloadFile(href: string) {
	const link = document.createElement('a')
	link.href = href
	link.download = href.split('/').pop() ?? ''
	document.body.appendChild(link)
	link.click()
	link.remove()
}

async function copyEmail(): Promise<string> {
	const copied = await copyText(person.email)
	return copied ? 'Email copied' : `Could not copy. The email is ${person.email}`
}

async function copyText(text: string): Promise<boolean> {
	if (navigator.clipboard?.writeText) {
		try {
			await navigator.clipboard.writeText(text)
			return true
		} catch {
			// Blocked or not allowed: fall back to the older copy command below.
		}
	}
	return legacyCopy(text)
}

function legacyCopy(text: string): boolean {
	const previousFocus =
		document.activeElement instanceof HTMLElement ? document.activeElement : null
	const field = document.createElement('textarea')
	field.value = text
	field.setAttribute('readonly', '')
	field.style.position = 'fixed'
	field.style.opacity = '0'
	// Inside the dialog while it is open, so its focus trap leaves the field alone.
	const host = previousFocus?.closest('[role="dialog"]') ?? document.body
	host.appendChild(field)
	field.select()
	let copied = false
	try {
		copied = document.execCommand('copy')
	} catch {
		copied = false
	}
	field.remove()
	previousFocus?.focus({ preventScroll: true })
	return copied
}

// Toast
const toastMessage = ref('')
const toastVisible = ref(false)
let toastTimer: ReturnType<typeof setTimeout> | undefined

async function showToast(message: string) {
	clearTimeout(toastTimer)
	// Clear first so a repeated message is announced again.
	toastMessage.value = ''
	await nextTick()
	toastMessage.value = message
	toastVisible.value = true
	toastTimer = setTimeout(() => {
		toastVisible.value = false
		toastTimer = setTimeout(() => (toastMessage.value = ''), 300)
	}, 2400)
}

// Cmd K on Apple devices, Ctrl K elsewhere, on every page.
let applePlatform = false
let openedWithKeyboard = false

function onGlobalKeydown(event: KeyboardEvent) {
	if (typeof event.key !== 'string' || event.key.toLowerCase() !== 'k') return
	if (event.altKey || event.shiftKey || event.repeat) return
	if (!(applePlatform ? event.metaKey : event.ctrlKey)) return
	event.preventDefault()
	if (!isOpen.value) openedWithKeyboard = true
	palette.toggle()
}

onMounted(() => {
	applePlatform = isApplePlatform()
	window.addEventListener('keydown', onGlobalKeydown)
})

onBeforeUnmount(() => {
	window.removeEventListener('keydown', onGlobalKeydown)
	clearTimeout(toastTimer)
})

// Theme
const itemClass =
	'flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-[9px] text-sm'

const ui = computed(() =>
	isDark.value
		? {
				backdrop: 'bg-black/55',
				panel: 'border-neutral-700 bg-[#0f0f0f] shadow-[0_30px_80px_rgba(0,0,0,0.7)]',
				input: 'border-neutral-800 text-white placeholder:text-neutral-500',
				item: 'text-neutral-200',
				itemActive: 'bg-neutral-800 text-white',
				hint: 'text-neutral-400',
				footer: 'border-neutral-800 text-neutral-400',
				toast: 'bg-white text-black shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
			}
		: {
				backdrop: 'bg-neutral-900/30',
				panel: 'border-neutral-200 bg-white shadow-[0_30px_80px_rgba(0,0,0,0.18)]',
				input: 'border-neutral-200 text-neutral-900 placeholder:text-neutral-500',
				item: 'text-neutral-800',
				itemActive: 'bg-neutral-100 text-neutral-900',
				hint: 'text-neutral-500',
				footer: 'border-neutral-200 text-neutral-500',
				toast: 'bg-neutral-900 text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]'
			}
)

const kbdClass = computed(() => [
	'rounded-md border border-b-2 px-1.5 py-px font-mono text-[11px] font-semibold',
	isDark.value
		? 'border-neutral-700 bg-neutral-800/80 text-neutral-400'
		: 'border-neutral-300 bg-neutral-100 text-neutral-600'
])
</script>
