// Case studies. The summary below is shared with the home page's featured project card.
// The case study page agent adds the full page content to this file.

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

export type CaseStudyDiagram = {
	title: string
	// Text alternative read by screen readers in place of the picture
	description: string
	scrollHint: string
	platform: { title: string; lines: string[] }
	service: { title: string; modules: string[] }
	crms: [string, string]
	monitoring: string
	eventsLabel: string
	oauthLabel: string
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
	tocLabel: string
	problem: CaseStudySection & { paragraphs: string[] }
	approach: CaseStudySection & { paragraphs: string[] }
	architecture: CaseStudySection & { caption: string; diagram: CaseStudyDiagram }
	decisions: CaseStudySection & {
		columns: { decision: string; why: string }
		tradeOffLabel: string
		rows: CaseStudyDecision[]
	}
	outcome: CaseStudySection & { stats: { value: string; label: string }[]; paragraphs: string[] }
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
			crms: ['HubSpot', 'Salesforce'],
			monitoring: 'Staff monitoring page',
			eventsLabel: 'events',
			oauthLabel: 'customer OAuth'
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
