<template>
	<ClientOnly>
		<AssistantLauncher v-show="!isOpen && !route.meta.hideAssistantLauncher" ref="launcher" />

		<TransitionRoot
			as="template"
			:show="isOpen"
			@after-enter="scrollToEnd"
			@after-leave="restoreFocus()"
		>
			<Dialog as="div" class="relative z-50" :initial-focus="input" @close="close">
				<TransitionChild
					as="template"
					enter="transition-opacity duration-300 ease-out motion-reduce:duration-150"
					enter-from="opacity-0"
					leave="transition-opacity duration-200 ease-in motion-reduce:duration-150"
					leave-to="opacity-0"
				>
					<div class="fixed inset-0 bg-black/40" aria-hidden="true" />
				</TransitionChild>

				<div class="fixed inset-0 flex justify-end sm:p-3">
					<TransitionChild
						as="template"
						enter="transition duration-300 ease-out motion-reduce:duration-150"
						enter-from="motion-safe:max-sm:translate-y-full motion-safe:sm:translate-x-full motion-reduce:opacity-0"
						leave="transition duration-200 ease-in motion-reduce:duration-150"
						leave-to="motion-safe:max-sm:translate-y-full motion-safe:sm:translate-x-full motion-reduce:opacity-0"
					>
						<DialogPanel
							class="flex h-full w-full flex-col overflow-hidden sm:max-w-md sm:rounded-2xl sm:border"
							:class="panelClass"
						>
							<div
								class="flex items-start justify-between gap-3 border-b px-4 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3"
								:class="dividerClass"
							>
								<div class="min-w-0">
									<div class="flex flex-wrap items-center gap-2">
										<DialogTitle as="h2" class="text-sm font-semibold" :class="textClass">
											Ask about {{ person.firstName }}
										</DialogTitle>
										<span
											v-if="api.isDemo"
											class="rounded-full border px-2 py-0.5 text-[11px] font-medium"
											:class="demoLabelClass"
										>
											Demo answers
										</span>
									</div>
									<DialogDescription class="mt-0.5 text-xs" :class="dimClass">
										Answers come from her CV and notes
									</DialogDescription>
								</div>
								<button
									type="button"
									class="shrink-0 cursor-pointer rounded-md border px-3 py-1 text-xs font-medium transition-colors"
									:class="[ghostClass, focusRing]"
									@click="close"
								>
									Close
								</button>
							</div>

							<div
								ref="log"
								role="log"
								aria-live="polite"
								aria-relevant="additions"
								aria-label="Conversation"
								tabindex="0"
								class="flex flex-1 flex-col gap-3 overflow-y-auto p-4 focus-visible:outline-2 focus-visible:-outline-offset-2"
								:class="focusOutlineColour"
							>
								<div :class="[bubbleBase, botBubbleClass]">
									<span class="sr-only">Assistant: </span>Hi. I answer questions about
									{{ person.firstName }} from her CV and notes, and I'll tell you when something is
									not in them. What would you like to know?
								</div>

								<template v-for="message in messages" :key="message.id">
									<div
										v-if="message.role === 'user'"
										:class="[bubbleBase, 'self-end rounded-br-sm', userBubbleClass]"
									>
										<span class="sr-only">You: </span>{{ message.text }}
									</div>

									<div
										v-else-if="message.role === 'assistant'"
										:class="[
											bubbleBase,
											message.kind === 'not_covered' ? notCoveredBubbleClass : botBubbleClass
										]"
									>
										<span class="sr-only">Assistant: </span>{{ message.text }}
										<p
											v-if="message.kind === 'not_covered'"
											class="mt-2 flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-normal"
											:class="notCoveredChipClass"
										>
											<Icon name="lucide:circle-help" size="12" aria-hidden="true" />
											Not in her CV or notes
										</p>
										<ul
											v-if="message.kind !== 'off_topic' && message.citations.length"
											class="mt-2 flex flex-wrap gap-1.5 whitespace-normal"
											aria-label="Sources"
										>
											<li
												v-for="citation in message.citations"
												:key="citation"
												class="rounded-full border px-2 py-0.5 text-[11px]"
												:class="citationClass"
											>
												{{ citation }}
											</li>
										</ul>
									</div>

									<div v-else :class="[bubbleBase, errorBubbleClass]">
										<span class="sr-only">Assistant: </span>{{ errorLead[message.error] }} or email
										{{ person.firstName }} at
										<a
											:href="`mailto:${person.email}`"
											class="rounded-sm font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
											:class="focusOutlineColour"
											>{{ person.email }}</a
										>.
									</div>
								</template>

								<div v-if="isLoading" :class="[bubbleBase, botBubbleClass]">
									<span class="sr-only">The assistant is typing</span>
									<span class="flex gap-1 py-1.5" aria-hidden="true">
										<span v-for="n in 3" :key="n" class="assistant-dot" :class="dotClass" />
									</span>
								</div>
							</div>

							<div
								class="flex flex-wrap gap-1.5 px-4 pb-2.5"
								role="group"
								aria-label="Suggested questions"
							>
								<button
									v-for="question in suggestions"
									:key="question"
									type="button"
									:disabled="isLoading"
									class="cursor-pointer rounded-full border px-3 py-1 text-left text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-50"
									:class="[suggestionClass, focusRing]"
									@click="send(question)"
								>
									{{ question }}
								</button>
							</div>

							<form class="border-t px-3 pt-2.5" :class="dividerClass" @submit.prevent="submit">
								<label :for="inputId" class="sr-only">Your question</label>
								<div class="flex items-end gap-2">
									<textarea
										:id="inputId"
										ref="input"
										v-model="draft"
										rows="1"
										:maxlength="ASSISTANT_MAX_MESSAGE_LENGTH"
										placeholder="Ask a question"
										autocomplete="off"
										enterkeyhint="send"
										:aria-describedby="showCounter ? counterId : undefined"
										class="block max-h-40 min-w-0 flex-1 resize-none rounded-lg border px-3 py-2 text-base focus:outline-2 focus:outline-offset-1 sm:text-sm"
										:class="[inputClass, focusOutlineColour]"
										@keydown.enter="onEnter"
									/>
									<button
										type="submit"
										:disabled="isLoading || !draft.trim()"
										class="h-10 shrink-0 cursor-pointer rounded-lg px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
										:class="[sendClass, focusRing]"
									>
										Send
									</button>
								</div>
								<p
									v-if="showCounter"
									:id="counterId"
									class="mt-1 text-right text-xs tabular-nums"
									:class="counterClass"
								>
									{{ draft.length }} of {{ ASSISTANT_MAX_MESSAGE_LENGTH }} characters
								</p>
							</form>

							<p
								class="px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-[11px]"
								:class="dimClass"
							>
								AI-generated from her CV and notes. Check the cited sources for anything important.
								<template v-if="!api.isDemo">
									Questions are saved so {{ person.firstName }} can improve the answers.
								</template>
							</p>
						</DialogPanel>
					</TransitionChild>
				</div>
			</Dialog>
		</TransitionRoot>
	</ClientOnly>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useId, useTemplateRef, watch } from 'vue'
import {
	Dialog,
	DialogDescription,
	DialogPanel,
	DialogTitle,
	TransitionChild,
	TransitionRoot
} from '@headlessui/vue'
import { useRoute } from '#imports'
import AssistantLauncher from '@/components/AssistantLauncher.vue'
import {
	ASSISTANT_HISTORY_TURNS,
	ASSISTANT_MAX_MESSAGE_LENGTH,
	useAssistantApi,
	type AssistantError,
	type AssistantKind,
	type AssistantTurn
} from '@/composables/useAssistantApi'
import { useAssistantPanel } from '@/composables/useSiteUi'
import { person } from '@/data/about'
import { useThemeClasses } from '@/data/theme'

type ChatMessage =
	| { id: number; role: 'user'; text: string }
	| { id: number; role: 'assistant'; kind: AssistantKind; text: string; citations: string[] }
	| { id: number; role: 'error'; error: AssistantError }

const suggestions = [
	'Has she built an MCP integration?',
	'Does she know Kubernetes?',
	'What did she build on her own?',
	'Is she open to remote work?'
]

const errorLead: Record<AssistantError, string> = {
	rate_limited: "That's a lot of questions in a short time. Please wait a minute and try again,",
	daily_limit_reached:
		'The assistant has answered as many questions as it can for today. Please try again tomorrow,',
	unavailable: "The assistant can't be reached right now. Please try again in a few minutes,"
}

// Show the counter once the question gets close to the limit.
const COUNTER_FROM = ASSISTANT_MAX_MESSAGE_LENGTH - 100

const { isOpen, pendingQuestion, close } = useAssistantPanel()
const api = useAssistantApi()
// A page hides the floating launcher with definePageMeta({ hideAssistantLauncher: true }).
const route = useRoute()
const { isDark, textClass } = useThemeClasses()

const launcher = useTemplateRef<InstanceType<typeof AssistantLauncher>>('launcher')
const log = useTemplateRef<HTMLDivElement>('log')
const input = useTemplateRef<HTMLTextAreaElement>('input')
const inputId = useId()
const counterId = useId()

// The conversation lives in memory for this visit only and is never stored.
const messages = ref<ChatMessage[]>([])
const draft = ref('')
const isLoading = ref(false)
let nextId = 0
let hasCheckedHealth = false
let returnFocusTo: HTMLElement | null = null

const showCounter = computed(() => draft.value.length >= COUNTER_FROM)

// The last turns of answered questions; questions that failed are left out.
function buildHistory(): AssistantTurn[] {
	const turns: AssistantTurn[] = []
	messages.value.forEach((message, index) => {
		if (message.role === 'user' && messages.value[index + 1]?.role === 'assistant') {
			turns.push({ role: 'user', content: message.text })
		} else if (message.role === 'assistant') {
			turns.push({ role: 'assistant', content: message.text })
		}
	})
	return turns.slice(-ASSISTANT_HISTORY_TURNS)
}

async function send(raw: string) {
	const text = raw.trim().slice(0, ASSISTANT_MAX_MESSAGE_LENGTH)
	if (!text || isLoading.value) return

	const history = buildHistory()
	messages.value.push({ id: nextId++, role: 'user', text })
	isLoading.value = true
	scrollToEnd()

	const result = await api.ask(text, history)

	isLoading.value = false
	if (result.ok) {
		const { kind, answer, citations } = result.reply
		messages.value.push({ id: nextId++, role: 'assistant', kind, text: answer, citations })
	} else {
		messages.value.push({ id: nextId++, role: 'error', error: result.error })
		// Give the question back so it can be sent again.
		if (!draft.value) draft.value = text
	}
	scrollToEnd()
}

function submit() {
	if (isLoading.value || !draft.value.trim()) return
	const text = draft.value
	draft.value = ''
	void send(text)
}

function onEnter(event: KeyboardEvent) {
	// Shift+Enter adds a new line; Enter while composing text (for example Japanese input) is not a send.
	if (event.shiftKey || event.isComposing) return
	event.preventDefault()
	submit()
}

function scrollToEnd() {
	nextTick(() => {
		const el = log.value
		if (el) el.scrollTop = el.scrollHeight
	})
}

// Grow the question box with its text, up to its max height, so nothing is cut off.
function resizeInput() {
	const el = input.value
	if (!el) return
	el.style.height = 'auto'
	el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`
}

watch(draft, () => nextTick(resizeInput))

// Headless UI keeps the rest of the page inert until the dialog unmounts, so its own focus
// restore can miss. Return focus to whatever opened the panel, or to the launcher if that is
// gone (for example the command palette, which closes itself first).
function restoreFocus(framesLeft = 10) {
	if (!import.meta.client) return
	const opener =
		returnFocusTo?.isConnected && returnFocusTo.getClientRects().length > 0 ? returnFocusTo : null
	const target = opener ?? launcher.value?.button ?? null
	if (!target) return
	target.focus()
	if (document.activeElement !== target && framesLeft > 0) {
		requestAnimationFrame(() => restoreFocus(framesLeft - 1))
	}
}

watch(isOpen, (open) => {
	if (!import.meta.client || !open) return
	// Runs before the DOM updates, so the opener still has focus.
	const active = document.activeElement
	returnFocusTo = active instanceof HTMLElement && active !== document.body ? active : null
	if (!hasCheckedHealth && !api.isDemo) {
		hasCheckedHealth = true
		void api.checkHealth()
	}
})

watch(
	[isOpen, pendingQuestion],
	([open, question]) => {
		if (!import.meta.client || !open || !question) return
		pendingQuestion.value = null
		if (isLoading.value) draft.value = question
		else void send(question)
	},
	{ immediate: true }
)

const panelClass = computed(() =>
	isDark.value
		? 'border-neutral-700 bg-neutral-950 text-neutral-100 sm:shadow-[0_20px_60px_rgba(0,0,0,0.6)]'
		: 'border-neutral-200 bg-white text-neutral-900 sm:shadow-[0_20px_60px_rgba(0,0,0,0.18)]'
)
const dividerClass = computed(() => (isDark.value ? 'border-neutral-800' : 'border-neutral-200'))
const dimClass = computed(() => (isDark.value ? 'text-neutral-400' : 'text-neutral-600'))
const focusOutlineColour = computed(() => (isDark.value ? 'outline-cyan-400' : 'outline-cyan-700'))
const focusRing = computed(() => [
	'focus-visible:outline-2 focus-visible:outline-offset-2',
	focusOutlineColour.value
])
const ghostClass = computed(() =>
	isDark.value
		? 'border-neutral-700 bg-neutral-800/60 text-white hover:bg-neutral-800'
		: 'border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100'
)
const demoLabelClass = computed(() =>
	isDark.value
		? 'border-amber-700/70 bg-amber-400/10 text-amber-200'
		: 'border-amber-300 bg-amber-50 text-amber-900'
)

const bubbleBase =
	'max-w-[88%] rounded-xl border px-3 py-2.5 text-sm leading-relaxed whitespace-pre-line [overflow-wrap:anywhere]'
const userBubbleClass = computed(() =>
	isDark.value ? 'border-white bg-white text-black' : 'border-neutral-900 bg-neutral-900 text-white'
)
const botBubbleClass = computed(() => [
	'self-start rounded-bl-sm',
	isDark.value
		? 'border-neutral-800 bg-neutral-900 text-neutral-200'
		: 'border-neutral-200 bg-neutral-100 text-neutral-800'
])
const notCoveredBubbleClass = computed(() => [
	'self-start rounded-bl-sm',
	isDark.value
		? 'border-amber-800/60 bg-amber-400/5 text-neutral-200'
		: 'border-amber-300 bg-amber-50/60 text-neutral-800'
])
const notCoveredChipClass = computed(() =>
	isDark.value
		? 'border-amber-700/70 bg-amber-400/10 text-amber-200'
		: 'border-amber-300 bg-amber-100 text-amber-900'
)
const citationClass = computed(() =>
	isDark.value
		? 'border-cyan-800 bg-cyan-950/60 text-cyan-200'
		: 'border-cyan-200 bg-cyan-50 text-cyan-900'
)
const errorBubbleClass = computed(() => [
	'self-start rounded-bl-sm',
	isDark.value
		? 'border-rose-900/70 bg-rose-950/40 text-rose-100'
		: 'border-rose-200 bg-rose-50 text-rose-900'
])
const dotClass = computed(() => (isDark.value ? 'bg-neutral-400' : 'bg-neutral-500'))
const suggestionClass = computed(() =>
	isDark.value
		? 'border-neutral-700 bg-neutral-800/70 text-neutral-100 hover:bg-neutral-800'
		: 'border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100'
)
const inputClass = computed(() =>
	isDark.value
		? 'border-neutral-700 bg-neutral-900 text-white placeholder:text-neutral-500'
		: 'border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-500'
)
const sendClass = computed(() =>
	isDark.value
		? 'bg-white text-black hover:bg-neutral-200'
		: 'bg-neutral-900 text-white hover:bg-neutral-700'
)
const counterClass = computed(() => {
	if (draft.value.length < ASSISTANT_MAX_MESSAGE_LENGTH) return dimClass.value
	return isDark.value ? 'text-amber-300' : 'text-amber-800'
})
</script>

<style scoped>
.assistant-dot {
	width: 6px;
	height: 6px;
	border-radius: 9999px;
	animation: assistant-dot 1s infinite;
}

.assistant-dot:nth-child(2) {
	animation-delay: 0.15s;
}

.assistant-dot:nth-child(3) {
	animation-delay: 0.3s;
}

@keyframes assistant-dot {
	0%,
	80%,
	100% {
		opacity: 0.3;
	}
	40% {
		opacity: 1;
	}
}

@media (prefers-reduced-motion: reduce) {
	.assistant-dot {
		animation: none;
		opacity: 0.6;
	}
}
</style>
