import { jsonResumeBody } from '../utils/cv'

// The CV as JSON Resume, readable from anywhere.
export default defineEventHandler((event) => {
	setResponseHeaders(event, {
		'Content-Type': 'application/json; charset=utf-8',
		'Access-Control-Allow-Origin': '*'
	})
	return jsonResumeBody(getRequestURL(event).origin)
})
