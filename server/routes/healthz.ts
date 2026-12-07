import { healthBody } from '../utils/cv'

export default defineEventHandler((event) => {
	setResponseHeaders(event, {
		'Content-Type': 'application/json; charset=utf-8',
		'Cache-Control': 'no-store'
	})
	return healthBody()
})
