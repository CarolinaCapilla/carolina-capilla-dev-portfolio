<template>
	<div>
		<HomeHero />
		<HomeProofRow />
		<TechMarquee />
		<FeaturedProject :study="crmCaseStudy" />
	</div>
</template>

<script setup lang="ts">
import FeaturedProject from '@/components/FeaturedProject.vue'
import HomeHero from '@/components/HomeHero.vue'
import HomeProofRow from '@/components/HomeProofRow.vue'
import TechMarquee from '@/components/TechMarquee.vue'
import { crmCaseStudy } from '@/data/case-studies'

const title = 'Carolina Capilla - Full-stack developer'
const description =
	'Carolina Capilla is a full-stack developer who builds features from the database to the button, with PHP, Laravel, Vue and Nuxt.'

useSeoMeta({
	title,
	ogTitle: title,
	description,
	ogDescription: description,
	ogImage: '/portfolio-home.png',
	twitterCard: 'summary_large_image'
})
</script>
