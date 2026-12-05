import { textCv } from '../utils/cv'

// The CV as plain text, without the colour codes the home address sends to curl.
export default defineEventHandler((event) => {
	setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
	return textCv(getRequestURL(event).origin, false)
})
