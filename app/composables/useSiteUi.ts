// Shared open/close state for site-wide overlays, so any page or component can open them.
// The command palette, the terminal view and the home page call these; the overlay
// components themselves are mounted once in app.vue.

export function useAssistantPanel() {
	const isOpen = useState('assistant-panel-open', () => false)
	const pendingQuestion = useState<string | null>('assistant-pending-question', () => null)

	const open = (question?: string) => {
		pendingQuestion.value = question?.trim() || null
		isOpen.value = true
	}
	const close = () => {
		isOpen.value = false
	}

	return { isOpen, pendingQuestion, open, close }
}

export function useCommandPalette() {
	const isOpen = useState('command-palette-open', () => false)

	const open = () => {
		isOpen.value = true
	}
	const close = () => {
		isOpen.value = false
	}
	const toggle = () => {
		isOpen.value = !isOpen.value
	}

	return { isOpen, open, close, toggle }
}
