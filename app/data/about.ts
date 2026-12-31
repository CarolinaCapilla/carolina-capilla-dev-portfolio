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
	role: 'Full-stack developer',
	avatar: '/avatar.jpeg',
	email: 'carolina.capilla@gmail.com',
	location: 'Europe/Madrid',
	locationIcon: 'pepicons-pop:earth-europe',
	languages: ['English / Bilingual', 'Spanish / Native']
}

// Used by the About page, the home page, the command palette and the terminal view.
export const cvDownload = { label: 'Download CV', href: '/Carolina-Capilla-CV.pdf' }

// Also linked from the home page and the command palette.
export const characterSheet: SocialLink = {
	name: 'Character sheet',
	icon: 'lucide:swords',
	link: 'https://nyaskoka-site.vercel.app/character'
}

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
	characterSheet,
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
			"I'm a full-stack developer, and what I enjoy most is owning a feature from the database right through to the button someone clicks.",
			"Most of my work has been in PHP and Laravel, with Vue and Nuxt on the front end. I'm just as happy sorting out a fiddly screen as building an integration API that gets two systems talking to each other.",
			'I care about the unglamorous parts too: tests, clear error messages, and finding the real cause of a bug before fixing it.',
			"These days I'm also having a good time with Python and AI tools, mostly by building things with them.",
			"I spent 10 years in London, so English or Spanish is all the same to me. I'm looking for remote or hybrid work in Madrid."
		]
	},
	work: {
		display: true,
		title: 'Work experience',
		experiences: [
			{
				company: 'ICEF (Train Your Agents platform)',
				timeframe: '12/2025 - 12/2026',
				role: 'Full-Stack Developer, AI and Agentic Systems',
				achievements: [
					'Worked on both sides of a training platform for education agencies: the screens people use and the API behind them.',
					"Built, on my own, the service that keeps customers' HubSpot or Salesforce in step with the platform, with secure sign-in, a preview before anything is written, failure alerts and 200+ automated tests. It took two weeks and was checked against live accounts.",
					'Worked on the MCP integration, so customers can connect ChatGPT or Claude with their consent and limited access. That included assistants that draft trainings, and making sure they never overwrite something a person has edited.',
					"Worked on the knowledge graph that gives the platform's AI assistant real facts about each company, and designed a page that would use it to suggest what an educator could create next.",
					'Worked on AI content features: training material from uploaded files, content that stays tied to its sources, and a person checking it before it is used.',
					'Looked after the GitHub Actions pipeline, wrote the deployment runbook and set up Slack alerts for when something important breaks.',
					'Set up my own AI-assisted workflow, where 7 agents plan, review, build and test each ticket and I approve the key steps.'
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
					'Built and looked after several live web applications with Laravel 10 and Vue 3.',
					'Led the move of an old Vue 2 app to Vue 3.',
					'Designed REST APIs for data features and reporting dashboards, and sped them up with caching and better queries.',
					'Made pages load faster by only sending the code each screen needs.',
					'Designed and maintained the MySQL databases behind those apps.',
					'Worked with product managers, designers and testers from the first requirements to release.'
				],
				images: [],
				tags: [
					{ name: 'PHP', icon: 'simple-icons:php' },
					{ name: 'Laravel', icon: 'simple-icons:laravel' },
					{ name: 'JavaScript', icon: 'simple-icons:javascript' },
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
					'Where most of my 5+ years have gone: APIs, queues, webhooks, sign-in and permissions, database design, integrations such as HubSpot and Salesforce, and the tests that keep it all working.',
				tags: [
					{ name: 'Laravel', icon: 'simple-icons:laravel' },
					{ name: 'PHP', icon: 'simple-icons:php' }
				]
			},
			{
				title: 'Vue.js/Vuetify/Tailwind CSS/Nuxt',
				description: 'The half people actually see. I build screens with Vue and Nuxt, style them with Tailwind CSS or Vuetify, and care about how they feel to use.',
				tags: [
					{ name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
					{ name: 'Vuetify', icon: 'simple-icons:vuetify' },
					{ name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
					{ name: 'Nuxt', icon: 'simple-icons:nuxtdotjs' }
				]
			},
			{
				title: 'Python and AI',
				description:
					'What I am enjoying at the moment: MCP, daily work with Claude Code, and agents in Python with the OpenAI Agents SDK, CrewAI and LangGraph. I am also building projects around RAG and checking how good the answers are.',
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
					'Getting code out safely: GitHub Actions that lint, check and test, deployment notes with a way back, Slack alerts, and Docker for local services.',
				tags: [
					{ name: 'GitHub Actions', icon: 'simple-icons:githubactions' },
					{ name: 'Docker', icon: 'simple-icons:docker' }
				]
			}
		] as Skill[]
	}
}
