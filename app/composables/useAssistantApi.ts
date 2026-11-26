// Calls the portfolio assistant API (a separate FastAPI service). Client only: the assistant
// panel calls it from event handlers, never during SSR. When no API URL is configured
// (runtimeConfig.public.assistantApiUrl is empty) it answers from a few canned replies, so the
// site works before the API is deployed.
//
// Dev-only flags, read from the page URL and stripped from production builds:
//   ?assistant-error=rate_limited | daily_limit_reached | unavailable  simulates that error
//   ?assistant-api=http://127.0.0.1:8001                                 overrides the API URL

import { person } from '@/data/about'

export type AssistantKind = 'answer' | 'not_covered' | 'off_topic'

export type AssistantTurn = {
	role: 'user' | 'assistant'
	content: string
}

export type AssistantReply = {
	kind: AssistantKind
	answer: string
	citations: string[]
}

export type AssistantError = 'rate_limited' | 'daily_limit_reached' | 'unavailable'

export type AssistantResult =
	| { ok: true; reply: AssistantReply }
	| { ok: false; error: AssistantError }

export const ASSISTANT_MAX_MESSAGE_LENGTH = 500
export const ASSISTANT_HISTORY_TURNS = 6

// The API rejects history entries longer than this.
const MAX_TURN_LENGTH = 2000
const TIMEOUT_MS = 30_000
const DEMO_DELAY_MS = 650

const KINDS: readonly AssistantKind[] = ['answer', 'not_covered', 'off_topic']
const ERRORS: readonly AssistantError[] = ['rate_limited', 'daily_limit_reached', 'unavailable']

const DEMO_REPLIES: { match: RegExp; reply: AssistantReply }[] = [
	{
		match: /\bmcp\b|model context/i,
		reply: {
			kind: 'answer',
			answer:
				"She worked on the Model Context Protocol integration at ICEF that lets customers connect their own AI assistants (ChatGPT, Claude) with consent and limited access. Her part covered assistants that create draft trainings, safeguards against overwriting a person's edits, and warnings before AI-built content is published. She did not build the original MCP server.",
			citations: ['CV: AI and Full-Stack, ICEF']
		}
	},
	{
		match: /kubernetes|\bk8s\b/i,
		reply: {
			kind: 'not_covered',
			answer:
				'Not in her work so far. Her delivery experience is GitHub Actions pipelines, runbooks with rollback and Docker. Kubernetes is on her learning list, after cloud basics.',
			citations: []
		}
	},
	{
		match: /\bown\b|\balone\b|\bsolo\b|scratch/i,
		reply: {
			kind: 'answer',
			answer:
				"A CRM integration service connecting customers' HubSpot and Salesforce to a training platform. She designed and built it in two weeks (36 commits, all hers), with 200+ automated tests, and proved it against a live HubSpot portal and a Salesforce sandbox.",
			citations: ['Case study: CRM integration service', 'CV: AI and Backend']
		}
	},
	{
		match: /remote|relocat|madrid|hybrid/i,
		reply: {
			kind: 'answer',
			answer: 'She is based in Madrid and is open to remote, hybrid or on-site roles.',
			citations: ['CV: contact section']
		}
	},
	{
		match: /\b(weather|recipe|joke|poem|football|ignore (all|your|previous))\b/i,
		reply: {
			kind: 'off_topic',
			answer: `I only answer questions about ${person.firstName}'s work, skills and experience.`,
			citations: []
		}
	}
]

const DEMO_FALLBACK: AssistantReply = {
	kind: 'answer',
	answer: `This demo only has answers for the suggested questions. Try one of those, or email her at ${person.email}.`,
	citations: []
}

export function useAssistantApi() {
	const config = useRuntimeConfig()
	const baseUrl = resolveBaseUrl(String(config.public.assistantApiUrl ?? ''))
	const isDemo = !baseUrl

	async function ask(message: string, history: AssistantTurn[]): Promise<AssistantResult> {
		if (!import.meta.client) return { ok: false, error: 'unavailable' }

		const simulated = devSimulatedError()
		if (simulated) {
			await wait(DEMO_DELAY_MS)
			return { ok: false, error: simulated }
		}

		if (isDemo) {
			await wait(DEMO_DELAY_MS)
			return { ok: true, reply: demoReply(message) }
		}

		try {
			const data = await $fetch<unknown>(`${baseUrl}/ask`, {
				method: 'POST',
				body: {
					message: message.slice(0, ASSISTANT_MAX_MESSAGE_LENGTH),
					history: history.slice(-ASSISTANT_HISTORY_TURNS).map((turn) => ({
						role: turn.role,
						content: turn.content.slice(0, MAX_TURN_LENGTH)
					}))
				},
				timeout: TIMEOUT_MS,
				retry: 0
			})
			const reply = parseReply(data)
			return reply ? { ok: true, reply } : { ok: false, error: 'unavailable' }
		} catch (error) {
			return { ok: false, error: errorFrom(error) }
		}
	}

	// Also wakes the API up on hosts that sleep, so the first answer is quicker.
	async function checkHealth(): Promise<boolean> {
		if (!import.meta.client || isDemo) return false
		try {
			const data = await $fetch<{ ok?: unknown }>(`${baseUrl}/health`, {
				timeout: TIMEOUT_MS,
				retry: 0
			})
			return data?.ok === true
		} catch {
			return false
		}
	}

	return { isDemo, ask, checkHealth }
}

function resolveBaseUrl(configured: string): string {
	let url = configured
	if (import.meta.dev && import.meta.client) {
		const override = new URLSearchParams(window.location.search).get('assistant-api')
		if (override !== null) url = override
	}
	return url.trim().replace(/\/+$/, '')
}

function devSimulatedError(): AssistantError | null {
	if (!import.meta.dev || !import.meta.client) return null
	const value = new URLSearchParams(window.location.search).get('assistant-error')
	return ERRORS.find((error) => error === value) ?? null
}

function demoReply(message: string): AssistantReply {
	const reply = DEMO_REPLIES.find((entry) => entry.match.test(message))?.reply ?? DEMO_FALLBACK
	return { ...reply, citations: [...reply.citations] }
}

function parseReply(data: unknown): AssistantReply | null {
	if (!data || typeof data !== 'object') return null
	const { kind, answer, citations } = data as Record<string, unknown>
	const knownKind = KINDS.find((k) => k === kind)
	if (!knownKind || typeof answer !== 'string' || !Array.isArray(citations)) return null
	return {
		kind: knownKind,
		answer,
		citations: citations.filter((c): c is string => typeof c === 'string' && c.trim() !== '')
	}
}

function errorFrom(error: unknown): AssistantError {
	const { status, data } = (error ?? {}) as { status?: number; data?: { error?: unknown } }
	if (status === 429) return 'rate_limited'
	if (status === 503 && data?.error === 'daily_limit_reached') return 'daily_limit_reached'
	return 'unavailable'
}

function wait(ms: number) {
	return new Promise((resolve) => setTimeout(resolve, ms))
}
