export interface ProjectTag {
	name: string
	icon?: string
}

export interface Project {
	id: number
	title: string
	description: string
	image: string
	tags?: ProjectTag[]
	// Internal page on this site, such as a case study
	to?: string
	link?: string
	source?: string
	isPortfolio?: boolean
}
