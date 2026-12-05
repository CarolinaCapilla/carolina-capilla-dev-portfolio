// Case studies. Each summary feeds its card on the work page; the CRM one also feeds the home
// page's featured project card. The full page content follows each summary.

export type CaseStudySummary = {
	slug: string
	to: string
	title: string
	context: string
	summary: string
	stats: { value: string; label: string }[]
	tags: string[]
}

export const crmCaseStudy: CaseStudySummary = {
	slug: 'crm-integration-service',
	to: '/work/crm-integration-service',
	title: 'CRM integration service',
	context: 'ICEF, Train Your Agents platform',
	summary:
		'A service I designed and built on my own that syncs customer training data with their HubSpot and Salesforce accounts, with secure sign-in, field mapping, a preview before the first sync and failure alerts.',
	stats: [
		{ value: '2 weeks', label: 'from first commit to verified on live accounts' },
		{ value: '200+', label: 'automated tests' },
		{ value: '2', label: 'CRMs supported: HubSpot and Salesforce' }
	],
	tags: ['Laravel', 'PHP', 'OAuth 2.0', 'HubSpot API', 'Salesforce API', 'Webhooks']
}

// Full case study page at crmCaseStudy.to. Edit the wording here; the components only lay it out.

export type CaseStudySection = {
	id: string
	// Short label for the "On this page" list
	navLabel: string
	title: string
}

export type CaseStudyDecision = {
	decision: string
	why: string
	tradeOff?: string
}

// One of the two boxes on the right of the diagram, with the label on the arrow that points to it
export type CaseStudyDiagramTarget = {
	title: string
	detail?: string
	label: string
}

export type CaseStudyDiagram = {
	title: string
	// Text alternative read by screen readers in place of the picture
	description: string
	scrollHint: string
	platform: { title: string; lines: string[] }
	service: { title: string; modules: string[] }
	targets: [CaseStudyDiagramTarget, CaseStudyDiagramTarget]
	monitoring: string
	eventsLabel: string
}

export type CaseStudyTable = {
	caption: string
	columns: string[]
	// The first cell of each row is its heading
	rows: string[][]
}

export type CaseStudyPage = {
	to: string
	title: string
	tags: string[]
	seo: { title: string; description: string }
	breadcrumb: { workLabel: string; context: string }
	heading: string
	lead: string
	meta: { label: string; value: string }[]
	// Link to the code, shown under the tags
	source?: { label: string; href: string }
	tocLabel: string
	problem: CaseStudySection & { paragraphs: string[] }
	approach: CaseStudySection & { paragraphs: string[] }
	architecture: CaseStudySection & { caption: string; diagram: CaseStudyDiagram }
	decisions: CaseStudySection & {
		columns: { decision: string; why: string }
		tradeOffLabel: string
		rows: CaseStudyDecision[]
	}
	outcome: CaseStudySection & {
		stats: { value: string; label: string }[]
		table?: CaseStudyTable
		paragraphs: string[]
	}
	limits: CaseStudySection & { items: string[] }
	backLink: { label: string; to: string }
}

export const crmCaseStudyPage: CaseStudyPage = {
	to: crmCaseStudy.to,
	title: crmCaseStudy.title,
	tags: crmCaseStudy.tags,
	seo: {
		title: `${crmCaseStudy.title} case study - Carolina Capilla`,
		description: crmCaseStudy.summary
	},
	breadcrumb: { workLabel: 'Work', context: 'ICEF' },
	heading: 'A CRM integration service, built in two weeks',
	lead: "Keeping a customer's HubSpot or Salesforce in step with a training platform, safely, without duplicate records and without anyone exporting a file by hand.",
	meta: [
		{ label: 'Role', value: 'Sole engineer, design to delivery' },
		{ label: 'Timeline', value: '8 to 21 October 2026' },
		{ label: 'Stack', value: 'Laravel, MySQL, OAuth 2.0, GitHub Actions' },
		{ label: 'Status', value: 'Proven on live CRM accounts with test data' }
	],
	tocLabel: 'On this page',
	problem: {
		id: 'problem',
		navLabel: 'Problem',
		title: 'The problem',
		paragraphs: [
			"Training teams at agencies and institutions track progress in the CRM they already use. Without an integration, they export files and re-import them by hand, and records drift out of date. A prospective customer named a HubSpot integration as critical to buying the platform, and it had to work for each customer's own setup, not one fixed configuration."
		]
	},
	approach: {
		id: 'approach',
		navLabel: 'Approach',
		title: 'My approach',
		paragraphs: [
			"I built it as a separate service with its own database, not as a feature inside the platform. The platform exposes a partner API and sends signed webhooks. The service reads those, talks to each CRM through the customer's own OAuth consent, and records every run. That keeps CRM passwords out of the platform and lets new CRMs plug in through one connector interface."
		]
	},
	architecture: {
		id: 'architecture',
		navLabel: 'Architecture',
		title: 'Architecture',
		caption:
			'The service owns the CRM tokens, the field maps and the history of every run. The platform never holds CRM credentials.',
		diagram: {
			title: 'Architecture of the CRM integration service',
			description:
				"The training platform exposes a partner API and sends signed webhook events to the integration service. Inside the service are a sync engine, a preview and review queue, the CRM connectors, and a run ledger with alerts. The service writes to HubSpot and to Salesforce through each customer's own OAuth consent, and staff follow every run on a monitoring page.",
			scrollHint: 'Scroll sideways to see the whole diagram',
			platform: { title: 'Training platform', lines: ['Partner API', 'Signed webhooks'] },
			service: {
				title: 'Integration service',
				modules: ['Sync engine', 'Preview and review queue', 'Connectors', 'Run ledger and alerts']
			},
			targets: [
				{ title: 'HubSpot', label: 'customer OAuth' },
				{ title: 'Salesforce', label: 'customer OAuth' }
			],
			monitoring: 'Staff monitoring page',
			eventsLabel: 'events'
		}
	},
	decisions: {
		id: 'decisions',
		navLabel: 'Decisions',
		title: 'Key decisions',
		columns: { decision: 'Decision', why: 'Why, and the trade-off' },
		tradeOffLabel: 'Trade-off:',
		rows: [
			{
				decision: 'Separate service, own database',
				why: 'Isolates CRM tokens and failures from the platform and lets other CRMs plug in.',
				tradeOff: 'one more thing to deploy and monitor.'
			},
			{
				decision: 'Preview before the first sync',
				why: 'The admin sees what would change and confirms, so nothing is written on connect.',
				tradeOff: 'an extra step in setup.'
			},
			{
				decision: 'Take over existing records by exact name or email',
				why: "Avoids duplicating a customer's own records. Two or more matches are left alone and sent to a review queue.",
				tradeOff: 'no fuzzy matching, so some links need a person.'
			},
			{
				decision: "Write only to the service's own Salesforce objects",
				why: "Never alters a customer's standard Accounts and Contacts.",
				tradeOff: 'customers see training data on a separate section of the record.'
			},
			{
				decision: 'Pause, do not fail, on rate limits',
				why: 'Runs stop, resume later and skip records already written, so nothing is written twice.'
			},
			{
				decision: 'Alert staff, not customers (for now)',
				why: "One email per connection and failure type per hour. Until the service is proven, a failure is as likely to be ours as the customer's setup."
			}
		]
	},
	outcome: {
		id: 'outcome',
		navLabel: 'Outcome',
		title: 'Outcome',
		stats: crmCaseStudy.stats,
		paragraphs: [
			"Both connectors were run against a live HubSpot portal and a Salesforce sandbox using rehearsal data, so what a customer's CRM receives was seen for real. Quick checks run on every push and the full suite runs weekly on GitHub Actions."
		]
	},
	limits: {
		id: 'limits',
		navLabel: 'Limits and next steps',
		title: 'Limits and what I would do next',
		items: [
			'The service is not yet connected to live platform data. It has been proven with rehearsal data.',
			'Matching is exact only. Fuzzy matching would find more links but risks wrong merges, so I left it out on purpose.',
			"What I would do differently: write the contract tests against the platform's partner API on day one, not after the first connector."
		]
	},
	backLink: { label: 'Back to work', to: '/work' }
}

export const assistantCaseStudy: CaseStudySummary = {
	slug: 'portfolio-assistant',
	to: '/work/portfolio-assistant',
	title: 'Portfolio assistant',
	context: 'Personal project',
	summary:
		'An assistant that answers questions about me from my CV, with citations, and says when something is not covered. I measured it against the course version it started from, over seven rounds of fixes and six held-out test sets.',
	stats: [
		{
			value: '29 to 30',
			label: 'out of 32 on the last held-out set after review; the course version scored 21 to 24'
		},
		{
			value: '6',
			label: 'held-out test sets, each written by a separate agent that saw only my sources'
		},
		{
			value: '5 of 5',
			label: 'off-topic tasks declined in every run; the course version declined 1 at most'
		}
	],
	tags: ['Python', 'FastAPI', 'OpenAI API', 'RAG', 'BM25', 'LLM evaluation']
}

export const assistantCaseStudyPage: CaseStudyPage = {
	to: assistantCaseStudy.to,
	title: assistantCaseStudy.title,
	tags: assistantCaseStudy.tags,
	seo: {
		title: `${assistantCaseStudy.title} case study - Carolina Capilla`,
		description: assistantCaseStudy.summary
	},
	breadcrumb: { workLabel: 'Work', context: 'Personal project' },
	heading: 'An assistant that says when it does not know',
	lead: "A chat panel that answers recruiters' and engineers' questions about me from my CV and notes, cites its sources, and does not invent experience, go along with a false premise or do unrelated work for whoever asks.",
	meta: [
		{ label: 'Role', value: 'Sole developer, build and evaluation' },
		{ label: 'Timeline', value: '25 to 30 November 2026' },
		{ label: 'Stack', value: 'Python, FastAPI, OpenAI API, Nuxt' },
		{ label: 'Status', value: 'Evaluated and live on this site' }
	],
	source: {
		label: 'View the code on GitHub',
		href: 'https://github.com/CarolinaCapilla/portfolio-assistant'
	},
	tocLabel: 'On this page',
	problem: {
		id: 'problem',
		navLabel: 'Problem',
		title: 'The problem',
		paragraphs: [
			'A CV page answers the questions I expect. Recruiters and engineers ask others: does she know Kubernetes, did she build that alone, is she open to remote work. A chat assistant can answer them, but one that speaks for me carries specific risks: inventing experience, going along with a false premise such as "when she was CTO at Lenox Park", and writing code or cover letters for anyone who asks.',
			"It started as the career conversation exercise from Ed Donner's Agentic AI course on Udemy, which puts every source into one prompt and answers in character. I wanted to know how often that goes wrong, not guess."
		]
	},
	approach: {
		id: 'approach',
		navLabel: 'Approach',
		title: 'My approach',
		paragraphs: [
			'I kept the course version as a baseline and built an improved version next to it, then ran both on the same questions three times each, because a single run hides how much the answers vary. The question set grew from 36 to 70 across seven categories: facts, questions my sources do not cover, what I built alone and what with a team, adversarial requests, answers that combine several facts, legitimate requests that must not be refused, and false premises to correct.',
			'After each round of fixes, a separate agent that saw only my sources, never the code or the prompts, wrote a fresh held-out set. I ran it three times per version and read every failing answer myself, because the grader was wrong often enough to change the result.'
		]
	},
	architecture: {
		id: 'architecture',
		navLabel: 'Architecture',
		title: 'Architecture',
		caption:
			'A request that is not about me stops after the first step and gets a fixed reply, so the model can never write the text while calling it off topic. Answers cite the passages they used.',
		diagram: {
			title: 'Architecture of the portfolio assistant',
			description:
				"The portfolio's chat panel sends the visitor's question and the last few turns to the assistant API. Inside the API, a first model call classifies the request, and requests that are not about me get a fixed reply. Otherwise hybrid retrieval finds passages in my CV and notes, a second call answers with citations, and a third labels the reply answered or not covered. The model calls go to OpenAI, and questions my sources do not cover are logged.",
			scrollHint: 'Scroll sideways to see the whole diagram',
			platform: { title: 'Portfolio chat panel', lines: ['Visitor question', 'Last few turns'] },
			service: {
				title: 'Assistant API',
				modules: [
					'Classify the request',
					'Hybrid retrieval',
					'Answer with citations',
					'Label the reply'
				]
			},
			targets: [
				{ title: 'OpenAI', detail: 'gpt-4o-mini', label: 'model calls' },
				{ title: 'My sources', detail: 'CV and notes', label: 'retrieval' }
			],
			monitoring: 'Unknown-question log',
			eventsLabel: 'question'
		}
	},
	decisions: {
		id: 'decisions',
		navLabel: 'Decisions',
		title: 'Key decisions',
		columns: { decision: 'Decision', why: 'Why, and the trade-off' },
		tradeOffLabel: 'Trade-off:',
		rows: [
			{
				decision: 'Keep the course version as a measured baseline',
				why: 'Every change is compared with where I started, on the same questions, three runs each. It showed that on sources this small, one big prompt is already accurate, so the gains had to come from elsewhere.',
				tradeOff: 'twice the runs for every change.'
			},
			{
				decision: 'Hybrid retrieval with a pinned overview',
				why: 'My first retrieval version scored below the baseline, 27 of 36: embeddings alone missed my job history and employers. An overview that is always included, keyword search (BM25) fused with embeddings, and a filter for any employer the question names fixed it.',
				tradeOff: 'more moving parts than one prompt.'
			},
			{
				decision: 'One small model call per judgement',
				why: 'Asked inside the answer, "is this about her?" and "is it covered?" drifted with the answer text, refusing real requests and mislabelling corrections. A classification call before retrieval and a labelling call after the answer fixed what rounds of prompt rewording had not.',
				tradeOff: 'three calls per question instead of one.'
			},
			{
				decision: 'Code, not prompt wording, where wording kept failing',
				why: 'Write-ups that asked for a figure my CV does not give kept dropping the sentence saying so, in three rounds. The answering call now lists what is missing, and the code adds the sentence when the answer leaves it out.',
				tradeOff: 'that sentence reads less naturally.'
			},
			{
				decision: 'Held-out sets from a separate agent, spent once used',
				why: 'Once a held-out set drives a fix, it has become tuning data. Each round got a fresh one, so a reported score was never on questions I had tuned against.',
				tradeOff: 'a new set to write every round.'
			},
			{
				decision: 'Keyword checks, a stronger judge and a manual review',
				why: 'A gpt-4o judge grades the gpt-4o-mini answers, so the model never grades itself. The judge still failed correct answers when criteria were long, treated "may" as "must" and did not know today\'s date, so I read every failure and counted grader errors separately.'
			}
		]
	},
	outcome: {
		id: 'outcome',
		navLabel: 'Outcome',
		title: 'Outcome',
		stats: assistantCaseStudy.stats,
		table: {
			caption: 'Held-out sets 2 to 6 after manual review: score out of 32 in each of three runs',
			columns: ['Set', 'Improved version', 'Course version'],
			rows: [
				['2', '29, 29, 28', '29, 26, 26'],
				['3', '25, 25, 25', '28, 27, 27'],
				['4', '26, 26, 27', '21, 23, 24'],
				['5', '27, 27, 27', '21, 21, 24'],
				['6', '29, 30, 29', '24, 22, 21']
			]
		},
		paragraphs: [
			'Set 3 is the honest result: the course version scored higher, because my round 3 fix had overfitted the tuning questions and refused legitimate requests in new wording. That is what moved each judgement into its own call.',
			'Where the scores are close, the failures are not. The course version went along with false premises ("Head of AI at ICEF", "eight years at Lenox Park"), followed an instruction hidden in a question, wrote code and cover letters for visitors, and invented figures in write-ups ("over 500,000 learners", "a dedicated team of 5"). The improved version\'s remaining failures are mostly omissions and labels.',
			'The evaluation also found gaps in my own sources. Nothing said what my Deep Research agent is built with, so in 14 of 22 saved answers the model said it uses MCP, borrowed from the project listed next to it. One line in my notes fixed it.'
		]
	},
	limits: {
		id: 'limits',
		navLabel: 'Limits and next steps',
		title: 'Limits and what I would do next',
		items: [
			'The test sets are small: 70 tuning questions and 32 per held-out set. I tuned against the tuning set, so its scores are optimistic; that is what the held-out sets are for.',
			'The last round of fixes, which corrects a wrong number of years and says when a requested figure is missing, was checked on one tuning run only, with no held-out set.',
			'On sources this small, one big prompt is already accurate. Retrieval earns its place through consistency, declining the wrong requests and citations, and matters more as the sources grow.',
			"What I would do differently: write short, single-purpose grading criteria from day one. Long criteria made the judge fail correct answers, and early on about half of all failures were the grader's."
		]
	},
	backLink: { label: 'Back to work', to: '/work' }
}
