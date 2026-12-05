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

const title = 'Carolina Capilla - Software engineer, backend and AI integrations'
const description =
	'Carolina Capilla is a software engineer who builds the backends and integrations that connect AI to real products: MCP, CRM syncs and agents.'

useSeoMeta({
	title,
	ogTitle: title,
	description,
	ogDescription: description,
	ogImage: '/portfolio-home.png',
	twitterCard: 'summary_large_image'
})
</script>
