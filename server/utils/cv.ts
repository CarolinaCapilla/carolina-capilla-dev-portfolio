// The CV for clients that are not browsers, as JSON Resume (jsonresume.org) and as text for a
// terminal. Built from the same data as the About and Work pages, so the three never disagree.
import { aboutContent, characterSheet, cvDownload, person, social } from '../../app/data/about'
import { promptUser } from '../../app/data/terminal'
import { projects } from '../../app/data/work'
import type { Project } from '../../app/types/project'

const WIDTH = 78
const CITY = 'Madrid'
const COUNTRY = 'Spain'
const COUNTRY_CODE = 'ES'

const profiles = social.filter((link) => !link.link.startsWith('mailto:'))

function projectUrl(project: Project, origin: string): string {
	if (project.to) return `${origin}${project.to}`
	if (project.isPortfolio) return origin
	return project.link ?? project.source ?? origin
}

// "12/2025" -> "2025-12", "2021" -> "2021". Anything else, such as "Present", means no date.
function isoDate(value = ''): string | undefined {
	const text = value.trim()
	const [, month = '', year = ''] = text.match(/^(\d{1,2})\/(\d{4})$/) ?? []
	if (year) return `${year}-${month.padStart(2, '0')}`
	return /^\d{4}$/.test(text) ? text : undefined
}

export function jsonResume(origin: string) {
	return {
		$schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
		basics: {
			name: person.name,
			label: person.role,
			email: person.email,
			url: origin,
			summary: aboutContent.intro.description.join('\n\n'),
			location: { city: CITY, countryCode: COUNTRY_CODE },
			// The character sheet is a page, not an account on a network.
			profiles: profiles
				.filter((link) => link !== characterSheet)
				.map((link) => ({
					network: link.name,
					username: link.link.split('/').filter(Boolean).pop() ?? '',
					url: link.link
				}))
		},
		work: aboutContent.work.experiences.map((job) => {
			const [start, end] = job.timeframe.split(/\s+-\s+/)
			return {
				name: job.company,
				position: job.role,
				startDate: isoDate(start),
				endDate: isoDate(end),
				highlights: job.achievements
			}
		}),
		education: aboutContent.studies.institutions.map((place) => ({
			institution: place.name,
			area: place.description
		})),
		skills: aboutContent.technical.skills.map((skill) => ({
			name: skill.title,
			keywords: skill.tags?.map((tag) => tag.name) ?? []
		})),
		languages: (person.languages ?? []).map((entry) => {
			const [language = entry, fluency] = entry.split(' / ')
			return { language, fluency }
		}),
		projects: projects.map((project) => ({
			name: project.title,
			description: project.description,
			url: projectUrl(project, origin),
			keywords: project.tags?.map((tag) => tag.name) ?? []
		})),
		meta: { canonical: `${origin}/cv.json`, version: 'v1.0.0' }
	}
}

export function jsonResumeBody(origin: string): string {
	return `${JSON.stringify(jsonResume(origin), null, 2)}\n`
}

// /healthz: a health check that answers the question a recruiter actually has.
export function healthBody(): string {
	const health = {
		status: 'ok',
		open_to_work: true,
		looking_for: `Full-time roles: ${person.role.charAt(0).toLowerCase()}${person.role.slice(1)}`,
		location: `${CITY}, ${COUNTRY}`,
		work_modes: ['remote', 'hybrid', 'on-site'],
		checked_at: new Date().toISOString()
	}
	return `${JSON.stringify(health, null, 2)}\n`
}

// Word wrap at WIDTH. The prefix (such as "- ") starts the first line and the rest hang under it.
function wrap(text: string, prefix = ''): string[] {
	const first = `  ${prefix}`
	const rest = ' '.repeat(first.length)
	const lines: string[] = []
	let line = first
	for (const word of text.split(/\s+/).filter(Boolean)) {
		const fresh = line === first || line === rest
		if (!fresh && line.length + 1 + word.length > WIDTH) {
			lines.push(line)
			line = rest + word
		} else {
			line += fresh ? word : ` ${word}`
		}
	}
	lines.push(line)
	return lines
}

function painter(colour: boolean) {
	const paint = (code: string) => (text: string) => (colour ? `\x1b[${code}m${text}\x1b[0m` : text)
	return {
		bold: paint('1'),
		dim: paint('2'),
		heading: paint('1;36'),
		prompt: paint('32'),
		link: paint('36')
	}
}

export function textCv(origin: string, colour: boolean): string {
	const s = painter(colour)
	const out: string[] = []
	const heading = (title: string) => out.push('', s.heading(title.toUpperCase()))

	out.push('', `  ${s.prompt(`${promptUser}:~$`)} whoami`, '')
	out.push(`  ${s.bold(person.name)}`, `  ${person.role}`)
	out.push(`  ${s.dim(`${CITY}, ${COUNTRY}  ·  ${person.email}`)}`)
	for (const link of profiles) out.push(`  ${s.link(link.link)}`)

	heading('About')
	aboutContent.intro.description.forEach((paragraph, index) => {
		if (index > 0) out.push('')
		out.push(...wrap(paragraph))
	})

	heading('Experience')
	aboutContent.work.experiences.forEach((job, index) => {
		if (index > 0) out.push('')
		out.push(`  ${s.bold(job.role)}`, `  ${s.dim(`${job.company}, ${job.timeframe}`)}`)
		for (const achievement of job.achievements) out.push(...wrap(achievement, '- '))
	})

	heading('Projects')
	projects.forEach((project, index) => {
		if (index > 0) out.push('')
		out.push(`  ${s.bold(project.title)}`, ...wrap(project.description))
		out.push(`  ${s.link(projectUrl(project, origin))}`)
	})

	heading('Skills')
	aboutContent.technical.skills.forEach((skill, index) => {
		if (index > 0) out.push('')
		out.push(`  ${s.bold(skill.title)}`)
		if (skill.description) out.push(...wrap(skill.description))
	})

	heading('Studies')
	aboutContent.studies.institutions.forEach((place, index) => {
		if (index > 0) out.push('')
		out.push(`  ${s.bold(place.name)}`, ...wrap(place.description))
	})

	heading('Languages')
	out.push(...wrap((person.languages ?? []).join(', ')))

	heading('More')
	out.push(`  Interactive terminal  ${s.link(`${origin}/terminal`)}`)
	out.push(`  As JSON Resume        ${s.prompt('curl')} ${s.link(`${origin}/cv.json`)}`)
	out.push(`  PDF                   ${s.link(`${origin}${cvDownload.href}`)}`)

	return `${out.join('\n')}\n\n`
}
