// Command definitions and output for the terminal view (/terminal).
// All portfolio content comes from about.ts, work.ts and case-studies.ts; this file only shapes it into lines.

import { aboutContent, cvDownloads, person, social } from '@/data/about'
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

// "CV: Full-Stack" becomes "full-stack"
const cvKind = (label: string) => label.replace(/^CV:\s*/i, '').toLowerCase()

export const cvCommand = (index: number, id: string) => (index === 0 ? 'cv' : `cv ${id}`)

type HelpRow = { usage: string; description: string }

const commandHelp: Record<Exclude<TerminalCommandName, 'cv'>, string> = {
	help: 'list the commands',
	about: 'who I am',
	skills: 'what I work with',
	projects: 'things I have built',
	case: `the ${crmCaseStudy.title} case study`,
	ask: 'ask the assistant about my work',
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
	...cvDownloads.map((cv, index) => ({
		usage: cvCommand(index, cv.id),
		description: `download my ${cvKind(cv.label)} CV`
	})),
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
		...helpRows.map((row) => [seg(`  ${pad(row.usage, width)}`, 'ok'), seg(row.description)])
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
