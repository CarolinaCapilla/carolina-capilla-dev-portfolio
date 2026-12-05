// Ways into the terminal view from any page: Ctrl + ` (which leaves it again on the terminal page)
// and, for visitors who open DevTools, a console note and a terminal() function.
import { useAssistantPanel, useCommandPalette } from '@/composables/useSiteUi'
import { isTerminalShortcut, terminalShortcutLabel } from '@/data/commands'
import { person } from '@/data/about'

declare global {
	interface Window {
		terminal?: () => string
	}
}

const TERMINAL_PATH = '/terminal'

export default defineNuxtPlugin(() => {
	const router = useRouter()
	const palette = useCommandPalette()
	const assistant = useAssistantPanel()

	const onTerminalPage = () => router.currentRoute.value.path === TERMINAL_PATH

	function openTerminal() {
		palette.close()
		assistant.close()
		void navigateTo(TERMINAL_PATH)
	}

	function leaveTerminal() {
		// Back to the page the visitor came from, or home when the terminal was their first page.
		if (window.history.state?.back) router.back()
		else void navigateTo('/')
	}

	useEventListener(window, 'keydown', (event: KeyboardEvent) => {
		if (!isTerminalShortcut(event)) return
		event.preventDefault()
		if (onTerminalPage()) leaveTerminal()
		else openTerminal()
	})

	window.terminal = () => {
		if (onTerminalPage()) return 'You are already in it. Type help at the prompt.'
		openTerminal()
		return 'Opening the terminal...'
	}

	printConsoleNote()
})

function printConsoleNote() {
	const origin = window.location.origin
	const mono = 'font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px'
	const prompt = `${mono}; color: #16a34a; font-weight: 600`
	const command = `${mono}; color: #0891b2; font-weight: 600`

	console.info(
		[
			`%c${person.firstName.toLowerCase()}@portfolio:~$ %cwhoami`,
			`%c${person.name}, ${person.role.charAt(0).toLowerCase()}${person.role.slice(1)}.`,
			'',
			'You opened DevTools, so you might prefer a shell:',
			`  %cterminal()%c         opens the terminal view (or press ${terminalShortcutLabel} on any page)`,
			`  %ccurl ${origin}%c  prints my CV in your own terminal`
		].join('\n'),
		prompt,
		command,
		mono,
		command,
		mono,
		command,
		mono
	)
}
