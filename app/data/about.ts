export type Achievement = string

export type ExperienceImage = {
	src: string
	alt: string
	width: number
	height: number
}

export type Experience = {
	company: string
	timeframe: string
	role: string
	achievements: Achievement[]
	images?: ExperienceImage[]
	tags?: SkillTag[]
}

export type Institution = {
	name: string
	description: string
}

export type SkillTag = {
	name: string
	icon?: string
}

export type SkillImage = ExperienceImage

export type Skill = {
	title: string
	description?: string
	tags?: SkillTag[]
	images?: SkillImage[]
}

export type Person = {
	firstName: string
	lastName: string
	name: string
	role: string
	avatar: string
	email: string
	location: string
	locationIcon?: string
	languages?: string[]
}

export type SocialLink = {
	name: string
	icon?: string
	link: string
}

export const person: Person = {
	firstName: 'Carolina',
	lastName: 'Capilla',
	name: 'Carolina Capilla',
	role: 'Software Engineer, backend and AI integrations',
	avatar: '/avatar.jpeg',
	email: 'carolina.capilla@gmail.com',
	location: 'Europe/Madrid',
	locationIcon: 'pepicons-pop:earth-europe',
	languages: ['English / Bilingual', 'Spanish / Native']
}

// Used by the About page, the home page, the command palette and the terminal view.
export const cvDownloads = [
	{ id: 'fullstack', label: 'CV: Full-Stack', href: '/Carolina-Capilla-Resume-AI-FullStack.pdf' },
	{ id: 'backend', label: 'CV: Backend', href: '/Carolina-Capilla-Resume-AI-Backend.pdf' }
]

export const social: SocialLink[] = [
	{
		name: 'GitHub',
		icon: 'uil:github',
		link: 'https://github.com/CarolinaCapilla'
	},
	{
		name: 'LinkedIn',
		icon: 'simple-icons:linkedin',
		link: 'https://www.linkedin.com/in/carolina-capilla'
	},
	{
		name: 'Email',
		icon: 'mdi:email',
		link: 'mailto:carolina.capilla@gmail.com'
	}
]

export const aboutContent = {
	title: `About – ${person.name}`,
	description: `Meet ${person.name}, ${person.role} from ${person.location}`,
	intro: {
		display: true,
		title: 'Introduction',
		description: [
			'Software engineer (backend and AI integrations) with 5+ years shipping production Laravel and Vue systems. At ICEF I worked actively on the Model Context Protocol (MCP) integration, the knowledge graph behind the AI assistant and the AI content features of an AI-enabled learning platform, built its CRM integration service (HubSpot and Salesforce) from scratch and maintained its GitHub Actions delivery pipeline.',
			'I design and run agentic engineering workflows with Claude Code, MCP servers and an Obsidian knowledge base every day, and I am building retrieval-augmented generation (RAG) and LLM evaluation projects.',
			'Open to full-time roles: remote, hybrid or on-site in Madrid.'
		]
	},
	work: {
		display: true,
		title: 'Work Experience',
		experiences: [
			{
				company: 'ICEF (Train Your Agents platform)',
				timeframe: '12/2025 - 12/2026',
				role: 'Full-Stack Developer, AI and Agentic Systems',
				achievements: [
					'Built from scratch, on my own, an integration service that automatically syncs customer training data with their CRM systems (HubSpot and Salesforce). It includes secure customer sign-in, field mapping, a preview before the first sync, automatic handling of rate limits, failure alerts and 200+ automated tests. Delivered in two weeks and verified against live accounts.',
					'Worked actively on the Model Context Protocol (MCP) integration that lets customers connect their own AI assistants (ChatGPT, Claude) to the platform with consent and limited access. Delivered AI assistants that create draft trainings, safeguards that stop them overwriting work a person edited, and warnings before AI-built content is published.',
					"Worked actively on a per-company knowledge graph that gives the platform's AI assistant accurate context about each customer, so answers are grounded in real records. Reviewed it end to end, tested it on a weekly schedule and checked the wording of its replies. Designed an extension of it into a suggestions page that uses the graph and platform analytics to recommend which trainings and content (documents, quick links) educators should create to engage their agents.",
					'Worked on AI content features: keeping AI-generated content tied to its sources, human review of AI output before use, creating training material from uploaded files, and a file library that works with or without AI writing.',
					'Improved the delivery pipeline on GitHub Actions: automated linting, static analysis and tests, a gate that checks changed code is covered by reviewed tests, staging checks that stop at the first failure and weekly regression runs. Wrote the deployment runbook with rollback steps and added Slack alerts for critical failures.',
					'Designed an AI-assisted development workflow in which 7 specialised AI agents plan, review, build and test each ticket, with human approval at key steps. Supported by an Obsidian knowledge base, persistent project memory and AI access to Jira and browser testing tools.'
				],
				images: [],
				tags: [
					{ name: 'MCP', icon: 'mdi:connection' },
					{ name: 'Claude Code', icon: 'simple-icons:anthropic' },
					{ name: 'OpenAI', icon: 'simple-icons:openai' },
					{ name: 'Laravel', icon: 'simple-icons:laravel' },
					{ name: 'Vue', icon: 'simple-icons:vuedotjs' },
					{ name: 'HubSpot', icon: 'simple-icons:hubspot' },
					{ name: 'Salesforce', icon: 'simple-icons:salesforce' },
					{ name: 'GitHub Actions', icon: 'simple-icons:githubactions' },
					{ name: 'MySQL', icon: 'simple-icons:mysql' }
				]
			},
			{
				company: 'Lenox Park Solutions, Inc.',
				timeframe: '2021 - 2025',
				role: 'Intermediate Full Stack Developer',
				achievements: [
					'Developed and maintained multiple production-level web applications utilizing Laravel 10 and Vue 3 Composition API, ensuring scalable solutions for diverse client needs.',
					'Led the migration of a legacy Vue 2 application to Vue 3, resulting in a 40% improvement in application performance.',
					'Designed, built, and optimized RESTful APIs for data-driven features and reporting dashboards, incorporating caching strategies and query optimization techniques to enhance performance.',
					'Collaborated with cross-functional teams including product managers, designers, and quality assurance engineers to deliver client-focused solutions from initial requirements gathering through successful deployment.',
					'Designed and maintained MySQL databases, ensuring data integrity, security, and optimal query performance for business-critical applications.',
					'Enhanced web application performance by implementing lazy loading, code splitting, and tree-shaking in Vue, substantially reducing initial bundle size and improving time-to-interactive for end users.',
					'Actively participated in agile development processes, utilizing Jira and Asana for task management and Slack for team communication, consistently meeting project milestones.'
				],
				images: [],
				tags: [
					{ name: 'PHP', icon: 'simple-icons:php' },
					{ name: 'Laravel', icon: 'simple-icons:laravel' },
					{ name: 'Javascript', icon: 'simple-icons:javascript' },
					{ name: 'Vue', icon: 'simple-icons:vuedotjs' },
					{ name: 'Vuetify', icon: 'simple-icons:vuetify' },
					{ name: 'Pinia', icon: 'simple-icons:pinia' },
					{ name: 'MySQL', icon: 'simple-icons:mysql' }
				]
			}
		] as Experience[]
	},
	studies: {
		display: true,
		title: 'Studies',
		institutions: [
			{
				name: 'Le Wagon Coding Bootcamp (London)',
				description: 'Full Stack Web Development – Computer Software'
			},
			{
				name: 'Agentic AI Engineering Course (Udemy)',
				description:
					'Agentic AI with Python & LLMs (OpenAI, Anthropic, Google, Grok). Built agents via OpenAI Agents SDK, CrewAI, LangGraph, AutoGen, MCP.'
			}
		] as Institution[]
	},
	technical: {
		display: true,
		title: 'Technical skills',
		skills: [
			{
				title: 'Laravel/PHP',
				description:
					'5+ years building production apps and APIs with Laravel (PHP): REST and partner APIs, OAuth, queues, webhooks, CRM integrations (HubSpot, Salesforce), authorisation, testing and database design.',
				tags: [
					{ name: 'Laravel', icon: 'simple-icons:laravel' },
					{ name: 'PHP', icon: 'simple-icons:php' }
				]
			},
			{
				title: 'Vue.js/Vuetify/Tailwind CSS/Nuxt',
				description: 'Building modern apps with Vue.js + Vuetify + Tailwind CSS + Nuxt.',
				tags: [
					{ name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
					{ name: 'Vuetify', icon: 'simple-icons:vuetify' },
					{ name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
					{ name: 'Nuxt', icon: 'simple-icons:nuxtdotjs' }
				]
			},
			{
				title: 'AI Engineering, MCP & Agentic AI',
				description:
					'Model Context Protocol (MCP) servers and clients, multi-agent workflows with Claude Code (custom skills, subagents, hooks), grounded generation, and Python agents with the OpenAI Agents SDK, CrewAI and LangGraph. Building RAG and LLM evaluation projects.',
				tags: [
					{ name: 'Python', icon: 'simple-icons:python' },
					{ name: 'OpenAI', icon: 'simple-icons:openai' },
					{ name: 'CrewAI', icon: 'mdi:robot-outline' },
					{ name: 'LangGraph', icon: 'ph:graph' }
				]
			},
			{
				title: 'DevOps: GitHub Actions & Docker',
				description:
					'CI/CD pipelines on GitHub Actions (lint, static analysis, tests, coverage gates, staging checks), deployment runbooks and rollback, Slack alerting, and Docker for local services.',
				tags: [
					{ name: 'GitHub Actions', icon: 'simple-icons:githubactions' },
					{ name: 'Docker', icon: 'simple-icons:docker' }
				]
			}
		] as Skill[]
	}
}
