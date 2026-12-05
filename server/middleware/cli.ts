import { jsonResumeBody, textCv } from '../utils/cv'

// At the home address, curl and other command-line clients get the CV as text, and clients that
// ask for JSON get JSON Resume. Anything that asks for HTML, such as a browser, gets the site.
const CLI_AGENT = /^(curl|wget|httpie|xh)\//i
// Wget saves to a file, where colour codes are only noise.
const COLOUR_AGENT = /^(curl|httpie|xh)\//i

export default defineEventHandler((event) => {
	if (event.method !== 'GET' && event.method !== 'HEAD') return
	const url = getRequestURL(event)
	if (url.pathname !== '/') return

	// One address, different answers by client: caches must keep them apart.
	appendResponseHeader(event, 'Vary', 'User-Agent, Accept')

	const accept = getRequestHeader(event, 'accept') ?? ''
	if (accept.includes('text/html')) return

	if (accept.includes('application/json')) {
		setResponseHeader(event, 'Content-Type', 'application/json; charset=utf-8')
		return jsonResumeBody(url.origin)
	}

	const agent = getRequestHeader(event, 'user-agent') ?? ''
	if (!CLI_AGENT.test(agent)) return
	setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
	return textCv(url.origin, COLOUR_AGENT.test(agent))
})
