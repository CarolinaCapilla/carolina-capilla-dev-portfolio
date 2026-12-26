// Command definitions and output for the terminal view (/terminal).
// All portfolio content comes from about.ts, work.ts and case-studies.ts; this file only shapes it into lines.

import { aboutContent, person, social } from '@/data/about'
import { crmCaseStudy } from '@/data/case-studies'
import { projects } from '@/data/work'

export type TerminalTone = 'text' | 'ok' | 'accent' | 'dim' | 'warn' | 'input'

export type TerminalSegment = {
	text: string
	tone?: TerminalTone
	// Internal route, rendered with NuxtLink
	to?: string
	// External, mailto or file link
	href?: string
	download?: boolean
}

export type TerminalLine = TerminalSegment[]

export type TerminalCommandName =
	| 'help'
	| 'about'
	| 'skills'
	| 'projects'
	| 'case'
	| 'ask'
	| 'cv'
	| 'contact'
	| 'theme'
	| 'clear'
	| 'exit'

export const seg = (text: string, tone: TerminalTone = 'text'): TerminalSegment => ({ text, tone })

const pad = (value: string, width: number) => value.padEnd(width)

export const displayUrl = (url: string) =>
	url
		.replace(/^mailto:/, '')
		.replace(/^https?:\/\/(www\.)?/, '')
		.replace(/\/$/, '')

export const fileName = (href: string) => href.split('/').pop() ?? href

export const promptUser = `${person.firstName.toLowerCase()}@portfolio`

type HelpRow = { usage: string; description: string }

const commandHelp: Record<TerminalCommandName, string> = {
	help: 'list the commands',
	about: 'who I am',
	skills: 'what I work with',
	projects: 'things I have built',
	case: `the ${crmCaseStudy.title} case study`,
	ask: 'ask the assistant about my work',
	cv: 'download my CV',
	contact: 'how to reach me',
	theme: 'switch between light and dark',
	clear: 'clear the screen',
	exit: 'back to the home page'
}

const helpRows: HelpRow[] = [
	{ usage: 'help', description: commandHelp.help },
	{ usage: 'about', description: commandHelp.about },
	{ usage: 'skills', description: commandHelp.skills },
	{ usage: 'projects', description: commandHelp.projects },
	{ usage: 'case', description: commandHelp.case },
	{ usage: 'ask <question>', description: commandHelp.ask },
	{ usage: 'cv', description: commandHelp.cv },
	{ usage: 'contact', description: commandHelp.contact },
	{ usage: 'theme', description: commandHelp.theme },
	{ usage: 'clear', description: commandHelp.clear },
	{ usage: 'exit', description: commandHelp.exit }
]

// What Tab can complete to: every command as typed, without its argument placeholder.
export const terminalCompletions: string[] = helpRows.map((row) => row.usage.replace(/\s<.*>$/, ''))

// Tappable shortcuts under the terminal, mainly for phones.
export const terminalChips: string[] = ['help', 'about', 'projects', 'case', 'cv', 'contact']

// Boot sequence from the approved mockup. Delays are in milliseconds.
const BOOT_WIDTH = 28
const bootStep = (
	time: string,
	label: TerminalSegment[],
	status: TerminalSegment
): TerminalLine => {
	const length = label.reduce((total, part) => total + part.text.length, 0)
	return [
		seg(`[ ${time} ] `, 'dim'),
		...label,
		seg(` ${'.'.repeat(Math.max(3, BOOT_WIDTH - length))} `),
		status
	]
}

export const bootSequence: { line: TerminalLine; delay: number }[] = [
	{ line: [seg('[ 0.01 ] ', 'dim'), seg('loading portfolio kernel')], delay: 120 },
	{
		line: bootStep('0.14', [seg('mounting '), seg('/work', 'accent')], seg('ok', 'ok')),
		delay: 140
	},
	{ line: bootStep('0.31', [seg('starting assistant index')], seg('ok', 'ok')), delay: 140 },
	{ line: bootStep('0.52', [seg('connecting mcp server')], seg('ok', 'ok')), delay: 140 },
	{
		line: bootStep('0.77', [seg('checking recruiter mode')], seg('minimal available', 'warn')),
		delay: 140
	},
	{ line: [], delay: 80 },
	{ line: [seg(person.name, 'accent'), seg(` - ${person.role}`)], delay: 60 },
	{ line: [seg('Type '), seg('help', 'ok'), seg(' to see commands.')], delay: 0 }
]

export function helpLines(): TerminalLine[] {
	const width = Math.max(...helpRows.map((row) => row.usage.length)) + 2
	return [
		[seg('Commands:')],
		...helpRows.map((row) => [seg(`  ${pad(row.usage, width)}`, 'ok'), seg(row.description)]),
		[],
		[seg('Some commands are not listed. Try what you would type at work.', 'dim')]
	]
}

export function aboutLines(): TerminalLine[] {
	const intro = aboutContent.intro.description.flatMap((paragraph) => [[], [seg(paragraph)]])
	return [
		[seg(person.name, 'accent'), seg(` - ${person.role}`)],
		[seg(person.location, 'dim')],
		...intro
	]
}

export function skillsLines(): TerminalLine[] {
	return aboutContent.technical.skills.flatMap((skill, index) => [
		...(index > 0 ? [[]] : []),
		[seg(skill.title, 'accent')],
		...(skill.description ? [[seg(skill.description)]] : [])
	])
}

// The CRM case study is listed first on its own, so it is left out here if work.ts also has it.
export const otherProjects = projects.filter((project) => project.to !== crmCaseStudy.to)

export function projectsLines(): TerminalLine[] {
	const linkLine = (label: string, url: string): TerminalLine => [
		seg(`${pad(label, 8)}`, 'dim'),
		{ text: displayUrl(url), href: url }
	]

	return [
		[
			seg('1. ', 'dim'),
			seg(crmCaseStudy.title, 'accent'),
			seg(` (${crmCaseStudy.context})`, 'dim')
		],
		[seg('Type '), seg('case', 'ok'), seg(' for the summary.')],
		...otherProjects.flatMap((project, index) => [
			[],
			[seg(`${index + 2}. `, 'dim'), seg(project.title, 'accent')],
			[seg(project.description)],
			...(project.to ? [[seg(pad('page', 8), 'dim'), { text: project.to, to: project.to }]] : []),
			...(project.link ? [linkLine('live', project.link)] : []),
			...(project.source ? [linkLine('source', project.source)] : [])
		])
	]
}

export function caseLines(): TerminalLine[] {
	const width = Math.max(...crmCaseStudy.stats.map((stat) => stat.value.length)) + 2
	return [
		[seg(crmCaseStudy.title, 'accent')],
		[seg(crmCaseStudy.context, 'dim')],
		[],
		[seg(crmCaseStudy.summary)],
		[],
		...crmCaseStudy.stats.map((stat) => [seg(pad(stat.value, width), 'ok'), seg(stat.label)]),
		[],
		[seg(pad('stack', width), 'dim'), seg(crmCaseStudy.tags.join(', '))],
		[],
		[seg('Full write-up: ', 'dim'), { text: crmCaseStudy.to, to: crmCaseStudy.to }]
	]
}

export function contactLines(): TerminalLine[] {
	const others = social.filter((item) => !item.link.startsWith('mailto:'))
	const width = Math.max('email'.length, ...others.map((item) => item.name.length)) + 2
	return [
		[seg(pad('email', width), 'dim'), { text: person.email, href: `mailto:${person.email}` }],
		...others.map((item) => [
			seg(pad(item.name.toLowerCase(), width), 'dim'),
			{ text: displayUrl(item.link), href: item.link }
		]),
		[],
		[seg('Type '), seg('cv', 'ok'), seg(' to download my CV.')]
	]
}

// Commands left out of help on purpose, for engineers who try what they would type at work:
// systemctl, git, man, sudo and rm. Everything they print is true; only the format is a joke.

// First developer role (Lenox Park), April 2021, from the CV.
const CAREER_START = new Date(2021, 3, 1)
const SERVICE_PID = '2021'

function timeSince(start: Date, now: Date): string {
	const months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth()
	const years = Math.floor(months / 12)
	const rest = months % 12
	const parts = [
		years ? `${years} year${years === 1 ? '' : 's'}` : '',
		rest ? `${rest} month${rest === 1 ? '' : 's'}` : ''
	]
	return `${parts.filter(Boolean).join(' ') || 'less than a month'} ago`
}

// "Software engineer, backend and AI integrations" -> "software engineer, backend and AI integrations"
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

function journalTime(now: Date): string {
	const month = now.toLocaleString('en-GB', { month: 'short' })
	const day = String(now.getDate()).padStart(2, '0')
	return `${month} ${day} ${now.toTimeString().slice(0, 8)}`
}

export function systemctlLines(unit: string, now = new Date()): TerminalLine[] {
	const name = unit.replace(/\.service$/, '').toLowerCase()
	if (name !== person.firstName.toLowerCase()) {
		return [
			[seg(`Unit ${name || '(none)'}.service could not be found.`, 'warn')],
			[seg('Try ', 'dim'), seg(`systemctl status ${person.firstName.toLowerCase()}`, 'ok')]
		]
	}
	const label = (text: string) => seg(`${text.padStart(11)}: `, 'dim')
	const journal = (message: string): TerminalLine => [
		seg(`${journalTime(now)} portfolio ${name}[${SERVICE_PID}]: `, 'dim'),
		seg(message)
	]
	return [
		[
			seg('* ', 'ok'),
			seg(`${name}.service`, 'accent'),
			seg(` - ${person.name}, ${lowerFirst(person.role)}`)
		],
		[label('Loaded'), seg(`loaded (/etc/systemd/system/${name}.service; enabled)`)],
		[
			label('Active'),
			seg('active (running)', 'ok'),
			seg(` since Apr 2021; ${timeSince(CAREER_START, now)}`)
		],
		[label('Docs'), seg(`man:${name}(1)`)],
		[label('Main PID'), seg(`${SERVICE_PID} (${name})`)],
		[label('Status'), seg('"Open to work: remote or hybrid in Madrid"')],
		[label('Tasks'), seg('Laravel, PHP, Vue, Nuxt, Python, integrations')],
		[label('CGroup'), seg(`/careers.slice/${name}.service`)],
		[
			seg(`${''.padStart(13)}├─ backend  `),
			seg('Laravel, PHP, REST APIs, OAuth, webhooks, MySQL', 'dim')
		],
		[
			seg(`${''.padStart(13)}├─ frontend `),
			seg('Vue, Nuxt, TypeScript, Tailwind CSS', 'dim')
		],
		[
			seg(`${''.padStart(13)}├─ ai       `),
			seg('MCP, agentic workflows, RAG, LLM evaluation', 'dim')
		],
		[
			seg(`${''.padStart(13)}└─ devops   `),
			seg('GitHub Actions, Docker, runbooks, Slack alerts', 'dim')
		],
		[],
		journal('Health check passed: open to work'),
		journal('Listening on ask, contact and cv')
	]
}

function shortHash(text: string): string {
	let hash = 0x811c9dc5
	for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0
	return hash.toString(16).padStart(8, '0').slice(0, 7)
}

// Newest first, in git's imperative mood. Dates and facts from the CV.
const careerCommits = [
	'Look for full-stack roles in Madrid',
	'Ship the portfolio assistant on Vercel and Neon',
	'Evaluate the portfolio assistant over seven rounds of fixes',
	'Build the CRM integration service for HubSpot and Salesforce on my own',
	'Work on the MCP integration and the knowledge graph at ICEF',
	'Join ICEF as full-stack developer, AI and agentic systems',
	'Finish the Agentic AI Engineering course',
	'Design REST APIs and MySQL databases at Lenox Park',
	'Join Lenox Park Solutions as a full stack developer',
	'Graduate from the Le Wagon bootcamp in London',
	'Initial commit'
]

export function gitLines(args: string): TerminalLine[] {
	const command = args.split(/\s+/)[0]?.toLowerCase() ?? ''
	if (command === 'log') {
		return careerCommits.map((message, index) => [
			seg(`${shortHash(message)} `, 'warn'),
			...(index === 0 ? [seg('(HEAD -> open-to-work) ', 'accent')] : []),
			seg(message)
		])
	}
	if (command === 'status') {
		return [
			[seg('On branch '), seg('open-to-work', 'accent')],
			[seg('nothing to commit, working tree clean')]
		]
	}
	return [
		[
			seg(command ? `git: '${command}' is not available here. Try ` : 'Try ', 'dim'),
			seg('git log', 'ok')
		]
	]
}

export function manLines(page: string, now = new Date()): TerminalLine[] {
	const name = person.firstName.toLowerCase()
	if (!page) return [[seg('What manual page do you want? Try ', 'dim'), seg(`man ${name}`, 'ok')]]
	if (page.toLowerCase() !== name) {
		return [[seg(`No manual entry for ${page}. Try `, 'dim'), seg(`man ${name}`, 'ok')]]
	}
	const title = `${name.toUpperCase()}(1)`
	const indent = '       '
	const section = (heading: string) => [seg(heading, 'accent')]
	const body = (text: string, tone: TerminalTone = 'text'): TerminalLine => [
		seg(`${indent}${text}`, tone)
	]
	const month = now.toLocaleString('en-GB', { month: 'long', year: 'numeric' })
	return [
		[seg(`${title}            Career Manual            ${title}`, 'dim')],
		[],
		section('NAME'),
		body(`${name} - ${lowerFirst(person.role)}`),
		[],
		section('SYNOPSIS'),
		body(`${name} [--backend] [--frontend] [--ai] --role full-time`),
		[],
		section('DESCRIPTION'),
		body('Builds features from the database to the screen, with Laravel'),
		body('and PHP behind and Vue and Nuxt in front. Good at getting two'),
		body('systems to talk. Enjoying Python and AI. Based in Madrid;'),
		body('looking for remote or hybrid work.'),
		[],
		section('OPTIONS'),
		body('--backend   Laravel, PHP, REST and partner APIs, OAuth, queues,'),
		body('            webhooks, MySQL'),
		body('--frontend  Vue, Nuxt, TypeScript, Tailwind CSS'),
		body('--ai        MCP, Claude Code workflows, OpenAI API, Python, RAG,'),
		body('            LLM evaluation'),
		body('--devops    GitHub Actions, Docker, deployment runbooks, alerting'),
		[],
		section('EXAMPLES'),
		body('ask Has she built an MCP integration?', 'ok'),
		body('       Ask the assistant, which answers from her CV and notes.'),
		body('curl /healthz', 'ok'),
		body('       Check whether she is open to work.'),
		[],
		section('SEE ALSO'),
		body('about(1), projects(1), case(1), cv(1), contact(1)'),
		[],
		section('BUGS'),
		body('No Kubernetes experience yet. Patches welcome.'),
		[],
		section('AUTHOR'),
		[
			seg(`${indent}${person.name} <`),
			{ text: person.email, href: `mailto:${person.email}` },
			seg('>')
		],
		[],
		[seg(`Portfolio            ${month}            ${title}`, 'dim')]
	]
}

// The text for `sudo`. Whether to open the contact form is the caller's job.
export function sudoLines(args: string): { lines: TerminalLine[]; hire: boolean } {
	const words = args.toLowerCase().split(/\s+/).filter(Boolean)
	if (words[0] === 'hire' && (!words[1] || words[1] === person.firstName.toLowerCase())) {
		return {
			hire: true,
			lines: [
				[seg('[sudo] password for recruiter: ********', 'dim')],
				[seg('Access granted. Opening the contact form...', 'ok')]
			]
		}
	}
	return {
		hire: false,
		lines: [
			[seg('recruiter is not in the sudoers file. This incident will be reported.', 'warn')],
			[seg('Try ', 'dim'), seg(`sudo hire ${person.firstName.toLowerCase()}`, 'ok')]
		]
	}
}

export function rmLines(args: string): TerminalLine[] {
	const target =
		args
			.split(/\s+/)
			.filter((part) => part && !part.startsWith('-'))
			.pop() ?? ''
	if (!target) return [[seg('rm: missing operand', 'warn')]]
	return [
		[seg(`rm: cannot remove '${target}': Read-only file system`, 'warn')],
		[
			seg('Years of work stay where they are. Type ', 'dim'),
			seg('clear', 'ok'),
			seg(' for a fresh screen.', 'dim')
		]
	]
}
