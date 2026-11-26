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
