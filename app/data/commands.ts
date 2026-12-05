// Command palette data helpers, shared by CommandPalette.vue and the navbar trigger.

export type CommandGroup = 'Go to' | 'Actions' | 'Links'

export type Command = {
	id: string
	group: CommandGroup
	title: string
	hint: string
	keywords?: string[]
	// Returns an optional toast message. Runs inside the click or key press, so downloads,
	// new tabs and the clipboard keep the visitor's gesture.
	run: () => string | undefined | Promise<string | undefined>
	// Run after the palette has closed and focus is back, for actions that open another overlay.
	deferred?: boolean
	// Keyboard shortcut shown next to the command, for commands that also have one.
	shortcut?: string
}

export const commandGroups: CommandGroup[] = ['Go to', 'Actions', 'Links']

// Ctrl + ` opens the terminal view from any page and leaves it again, as it toggles the terminal
// in VS Code. Ctrl on every platform, Mac included, as in VS Code.
export const terminalShortcutLabel = 'Ctrl `'

export function isTerminalShortcut(event: KeyboardEvent): boolean {
	if (!event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.repeat)
		return false
	// The key left of 1 on most layouts, or wherever the layout puts the backtick.
	return event.code === 'Backquote' || event.key === '`'
}

// Browser only: call from onMounted or an event handler.
export function isApplePlatform(): boolean {
	const nav = navigator as Navigator & { userAgentData?: { platform?: string } }
	const platform = nav.userAgentData?.platform || nav.platform || nav.userAgent
	return /mac|iphone|ipad|ipod/i.test(platform)
}

// Case-insensitive match on the title plus keywords. Every word of the query must appear;
// title matches rank above keyword matches. 0 means no match.
export function scoreCommand(command: Command, query: string): number {
	const title = command.title.toLowerCase()
	const haystack = [title, ...(command.keywords ?? [])].join(' ').toLowerCase()
	const words = query.split(/\s+/).filter(Boolean)

	if (!words.every((word) => haystack.includes(word))) return 0
	if (title.startsWith(query)) return 4
	if (title.split(/\s+/).some((word) => word.startsWith(query))) return 3
	if (title.includes(query)) return 2
	return 1
}
