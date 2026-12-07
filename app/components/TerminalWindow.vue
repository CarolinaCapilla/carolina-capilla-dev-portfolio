<template>
	<div>
		<div
			class="overflow-hidden rounded-xl border border-[#2a3a3f] bg-[#070b0c]"
			:class="
				isDark ? 'shadow-[0_20px_60px_rgba(0,0,0,0.55)]' : 'shadow-[0_20px_50px_rgba(0,0,0,0.18)]'
			"
			@click="onWindowClick"
		>
			<div
				class="flex items-center gap-2 border-b border-[#1d2a2e] bg-[#0d1517] px-3.5 py-2 font-mono text-xs text-[#7a9299]"
				aria-hidden="true"
			>
				<span class="inline-block size-2.5 rounded-full bg-[#2c3b40]" />
				<span class="inline-block size-2.5 rounded-full bg-[#2c3b40]" />
				<span class="inline-block size-2.5 rounded-full bg-[#2c3b40]" />
				<span class="ml-2">{{ promptUser }}: ~</span>
			</div>

			<div
				ref="screenEl"
				role="region"
				aria-label="Terminal"
				tabindex="0"
				class="h-[460px] max-h-[65svh] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-[1.6] text-[#b8d4da] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-400 sm:px-[18px] sm:text-sm"
			>
				<div role="log" aria-live="polite" aria-label="Terminal output">
					<div
						v-for="line in lines"
						:key="line.id"
						class="min-h-[1.6em] whitespace-pre-wrap [overflow-wrap:anywhere]"
					>
						<template v-for="(part, index) in line.segments" :key="index">
							<NuxtLink v-if="part.to" :to="part.to" :class="linkClass">{{ part.text }}</NuxtLink>
							<a
								v-else-if="part.href"
								:href="part.href"
								:class="linkClass"
								:download="part.download ? '' : undefined"
								:target="isExternal(part.href) ? '_blank' : undefined"
								:rel="isExternal(part.href) ? 'noopener' : undefined"
								>{{ part.text }}</a
							>
							<span v-else :class="toneClass[part.tone ?? 'text']">{{ part.text }}</span>
						</template>
					</div>
				</div>

				<form
					v-if="booted"
					class="-mx-1 flex items-baseline gap-2 rounded px-1 focus-within:outline-2 focus-within:outline-cyan-400/70"
					@submit.prevent="submit"
				>
					<label :for="inputId" class="sr-only">Type a command, then press Enter</label>
					<span class="shrink-0" aria-hidden="true"
						><span class="text-green-400">{{ promptUser }}</span
						><span class="text-[#6b8790]">:~$</span></span
					>
					<!-- Prettier self-closes void elements; the repo's ESLint rule wants them open. -->
					<!-- prettier-ignore -->
					<input
						:id="inputId"
						ref="inputEl"
						v-model="draft"
						type="text"
						autocomplete="off"
						autocapitalize="none"
						autocorrect="off"
						spellcheck="false"
						enterkeyhint="send"
						class="min-w-0 flex-1 bg-transparent text-base text-white caret-cyan-400 outline-none sm:text-sm"
						@keydown="onKeydown"
					>
				</form>
			</div>
		</div>

		<p v-if="animating" class="mt-2 font-mono text-xs" :class="dimClass">
			Press any key or
			<button
				ref="skipEl"
				type="button"
				class="cursor-pointer underline underline-offset-2"
				:class="accentClass"
				@click="skip"
			>
				skip the intro</button
			>.
		</p>

		<div role="group" aria-label="Quick commands" class="mt-4 flex flex-wrap gap-2">
			<button
				v-for="chip in terminalChips"
				:key="chip"
				type="button"
				class="min-h-10 cursor-pointer rounded-full border px-4 font-mono text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
				:class="chipButtonClass"
				@click="run(chip)"
			>
				{{ chip }}
			</button>
		</div>

		<div class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px]" :class="dimClass">
			<span><kbd :class="kbdClass">Tab</kbd> complete</span>
			<span><kbd :class="kbdClass">Up</kbd> history</span>
			<span
				><kbd :class="kbdClass">{{ paletteKey }}</kbd> palette</span
			>
			<span
				><kbd :class="kbdClass">{{ terminalShortcutLabel }}</kbd> leave</span
			>
		</div>

		<ContactModal v-model:open="contactOpen" />
	</div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ContactModal from '@/components/ContactModal.vue'
import { cvDownload } from '@/data/about'
import { terminalShortcutLabel } from '@/data/commands'
import {
	aboutLines,
	bootSequence,
	caseLines,
	contactLines,
	fileName,
	gitLines,
	helpLines,
	manLines,
	projectsLines,
	promptUser,
	rmLines,
	seg,
	skillsLines,
	sudoLines,
	systemctlLines,
	terminalChips,
	terminalCompletions,
	type TerminalLine,
	type TerminalTone
} from '@/data/terminal'
import { useThemeClasses } from '@/data/theme'

const props = defineProps<{
	// The page sets this once it knows the visitor's saved mode, so the boot only runs when visible.
	active: boolean
}>()

const BOOTED_KEY = 'cc-terminal-booted'
const inputId = 'terminal-input'

const { isDark, toggleTheme } = useThemeClasses()
const { open: openAssistant } = useAssistantPanel()

const screenEl = ref<HTMLElement | null>(null)
const inputEl = ref<HTMLInputElement | null>(null)
const skipEl = ref<HTMLButtonElement | null>(null)

const lines = ref<{ id: number; segments: TerminalLine }[]>([])
const contactOpen = ref(false)
const draft = ref('')
const booted = ref(false)
const animating = ref(false)
const paletteKey = ref('Ctrl K')

const history: string[] = []
let historyIndex = 0
let nextId = 0
let bootPromise: Promise<void> | null = null
let skipRequested = false
let disposed = false
let wake: (() => void) | null = null

const toneClass: Record<TerminalTone, string> = {
	text: '',
	ok: 'text-green-400',
	accent: 'text-cyan-400',
	dim: 'text-[#6b8790]',
	warn: 'text-amber-200',
	input: 'text-white'
}
const linkClass =
	'text-cyan-300 underline underline-offset-2 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-cyan-300 rounded-sm'

const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))
const accentClass = computed(() => (isDark.value ? 'text-cyan-400' : 'text-cyan-700'))
const kbdClass = computed(() => [
	'rounded-md border border-b-2 px-1.5 py-px font-mono text-[11px] font-semibold',
	isDark.value
		? 'border-neutral-700 bg-neutral-800/80 text-neutral-300'
		: 'border-neutral-300 bg-neutral-100 text-neutral-700'
])
const chipButtonClass = computed(() =>
	isDark.value
		? 'border-neutral-700 bg-neutral-800/60 text-neutral-100 hover:bg-neutral-700/70'
		: 'border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100'
)

const isExternal = (href: string) => /^https?:\/\//.test(href)

const matches = (query: string) =>
	typeof window !== 'undefined' && typeof window.matchMedia === 'function'
		? window.matchMedia(query).matches
		: false

function readSession(key: string): string | null {
	try {
		return window.sessionStorage.getItem(key)
	} catch {
		return null
	}
}

function writeSession(key: string, value: string) {
	try {
		window.sessionStorage.setItem(key, value)
	} catch {
		// Storage can be blocked; the boot then simply animates again next time.
	}
}

function scrollToBottom() {
	nextTick(() => {
		if (screenEl.value) screenEl.value.scrollTop = screenEl.value.scrollHeight
	})
}

function print(...output: TerminalLine[]) {
	for (const segments of output) lines.value.push({ id: nextId++, segments })
	scrollToBottom()
}

function focusInput() {
	inputEl.value?.focus({ preventScroll: true })
	scrollToBottom()
}

const wait = (ms: number) =>
	new Promise<void>((resolve) => {
		const timer = window.setTimeout(() => {
			wake = null
			resolve()
		}, ms)
		wake = () => {
			window.clearTimeout(timer)
			wake = null
			resolve()
		}
	})

function skip() {
	skipRequested = true
	wake?.()
}

async function runBoot() {
	const animate = !matches('(prefers-reduced-motion: reduce)') && readSession(BOOTED_KEY) !== '1'
	animating.value = animate

	for (const step of bootSequence) {
		if (disposed) return
		print(step.line)
		if (animate && !skipRequested && step.delay > 0) await wait(step.delay)
	}

	writeSession(BOOTED_KEY, '1')
	const focusWasOnSkip = typeof document !== 'undefined' && document.activeElement === skipEl.value
	animating.value = false
	booted.value = true
	await nextTick()

	// Put the cursor in the prompt unless the visitor is already somewhere else (a chip, a link)
	// or on a touch screen, where focusing would pop up the keyboard unasked.
	const focusIsFree =
		typeof document !== 'undefined' &&
		(focusWasOnSkip || !document.activeElement || document.activeElement === document.body)
	if (focusIsFree && !matches('(pointer: coarse)')) focusInput()
}

function startBoot() {
	if (!bootPromise) bootPromise = runBoot()
	return bootPromise
}

watch(
	() => props.active,
	(active) => {
		if (active && typeof window !== 'undefined') startBoot()
	}
)

// Any key skips the intro. Nothing is prevented, so Cmd or Ctrl K still reaches the palette.
useEventListener('keydown', () => {
	if (animating.value) skip()
})

onMounted(() => {
	const platform = navigator.userAgent || ''
	if (/Mac|iPhone|iPad/i.test(platform)) paletteKey.value = 'Cmd K'
	if (props.active) startBoot()
})

onBeforeUnmount(() => {
	disposed = true
	wake?.()
})

function downloadFile(href: string) {
	if (typeof document === 'undefined') return
	const anchor = document.createElement('a')
	anchor.href = href
	anchor.download = ''
	document.body.appendChild(anchor)
	anchor.click()
	anchor.remove()
}

async function run(raw: string) {
	if (!booted.value) {
		skip()
		await startBoot()
	}

	const input = raw.trim()
	print([seg(promptUser, 'ok'), seg(':~$ ', 'dim'), seg(input, 'input')])
	if (!input) return

	if (history[history.length - 1] !== input) history.push(input)
	historyIndex = history.length

	const first = input.split(/\s+/)[0] ?? ''
	const name = first.toLowerCase()
	const args = input.slice(first.length).trim()

	switch (name) {
		case 'help':
			print(...helpLines())
			break
		case 'about':
			print(...aboutLines())
			break
		case 'skills':
			print(...skillsLines())
			break
		case 'projects':
			print(...projectsLines())
			break
		case 'case':
			print(...caseLines())
			break
		case 'contact':
			print(...contactLines())
			break
		case 'ask':
			if (args) {
				print([seg('Asking the assistant: ', 'dim'), seg(args, 'input')])
				openAssistant(args)
			} else {
				print([
					seg('Opening the assistant. You can also type '),
					seg('ask <question>', 'ok'),
					seg('.')
				])
				openAssistant()
			}
			break
		case 'cv':
			print([
				seg('Downloading '),
				{ text: fileName(cvDownload.href), href: cvDownload.href, download: true },
				seg(' ...', 'dim')
			])
			downloadFile(cvDownload.href)
			break
		case 'theme': {
			const next = isDark.value ? 'light' : 'dark'
			toggleTheme()
			print([seg(`Theme switched to ${next}.`)])
			break
		}
		case 'curl':
			await curl(args)
			break
		case 'systemctl':
			print(...systemctlLines(args.replace(/^status\s*/i, '')))
			break
		case 'git':
			print(...gitLines(args))
			break
		case 'man':
			print(...manLines(args))
			break
		case 'sudo': {
			const { lines: output, hire } = sudoLines(args)
			print(...output)
			if (hire) contactOpen.value = true
			break
		}
		case 'rm':
			print(...rmLines(args))
			break
		case 'clear':
			lines.value = []
			break
		case 'exit':
			print([seg('Leaving the terminal. See you on the home page.', 'dim')])
			navigateTo('/')
			break
		default:
			print([
				seg(`Sorry, I do not know "${first}". Type `),
				seg('help', 'ok'),
				seg(' to see the commands.')
			])
	}
}

// Left out of help on purpose: a find for visitors who try it. Prints what curl prints for this
// site in a real terminal (the CV as text, JSON Resume for /cv.json, the health check for
// /healthz), then says so.
async function curl(args: string) {
	const { host, origin } = window.location
	const address =
		args
			.split(/\s+/)
			.filter((part) => part && !part.startsWith('-'))
			.pop() ?? ''
	let path = '/'
	if (address.startsWith('/')) {
		path = address
	} else if (address) {
		let url: URL | null = null
		try {
			url = new URL(address.includes('://') ? address : `https://${address}`)
		} catch {
			url = null
		}
		if (!url || url.host !== host) {
			print([
				seg(`curl: (6) Could not resolve host: ${url?.host ?? address}`, 'warn'),
				seg(` (this terminal only reaches ${host})`, 'dim')
			])
			return
		}
		path = url.pathname
	}

	// The site's JSON endpoints answer as themselves; any other path gets the CV, as / does.
	const endpoint = ['/cv.json', '/healthz'].find((known) => path.replace(/\/$/, '') === known)
	let body = ''
	try {
		body = await $fetch<string>(endpoint ?? '/cv.txt', { responseType: 'text' })
	} catch {
		print([seg(`curl: (7) Failed to connect to ${host}. Try again in a moment.`, 'warn')])
		return
	}
	print(...body.replace(/\n+$/, '').split('\n').map(cvLine))
	print(
		[],
		[
			seg('This works in your own terminal too: ', 'dim'),
			seg(`curl ${origin}${endpoint ?? ''}`, 'ok')
		]
	)
}

// Headings in the accent colour and addresses as links.
function cvLine(line: string): TerminalLine {
	if (/^[A-Z]{3,}$/.test(line)) return [seg(line, 'accent')]
	return line
		.split(/(https?:\/\/[^\s",]+)/)
		.filter(Boolean)
		.map((part) => (/^https?:\/\//.test(part) ? { text: part, href: part } : seg(part)))
}

function submit() {
	const value = draft.value
	draft.value = ''
	run(value)
}

function moveCaretToEnd() {
	nextTick(() => {
		const el = inputEl.value
		if (el) el.setSelectionRange(el.value.length, el.value.length)
	})
}

function complete() {
	const value = draft.value.trimStart().toLowerCase()
	const found = terminalCompletions.filter((command) => command.startsWith(value))
	if (found.length === 0) return

	if (found.length === 1) {
		const only = found[0] ?? ''
		draft.value = only === 'ask' ? 'ask ' : only
		return
	}

	let prefix = found[0] ?? ''
	for (const command of found) {
		while (!command.startsWith(prefix)) prefix = prefix.slice(0, -1)
	}
	if (prefix.length > value.length) draft.value = prefix
	else print([seg(found.join('   '), 'dim')])
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === 'ArrowUp') {
		if (!history.length) return
		event.preventDefault()
		historyIndex = Math.max(0, historyIndex - 1)
		draft.value = history[historyIndex] ?? ''
		moveCaretToEnd()
	} else if (event.key === 'ArrowDown') {
		if (historyIndex >= history.length) return
		event.preventDefault()
		historyIndex += 1
		draft.value = history[historyIndex] ?? ''
		moveCaretToEnd()
	} else if (
		event.key === 'Tab' &&
		!event.shiftKey &&
		!event.altKey &&
		!event.ctrlKey &&
		!event.metaKey &&
		draft.value.trim()
	) {
		// Only complete when something is typed, so Tab on an empty prompt still moves focus on.
		event.preventDefault()
		complete()
	}
}

function onWindowClick(event: MouseEvent) {
	const target = event.target as HTMLElement | null
	if (target?.closest('a, button, input')) return
	if (typeof window !== 'undefined' && window.getSelection()?.toString()) return
	inputEl.value?.focus({ preventScroll: true })
}

// Used by the page when the visitor switches back to the terminal. Skipped on touch screens.
defineExpose({
	focusInput: () => {
		if (!matches('(pointer: coarse)')) focusInput()
	}
})
</script>
