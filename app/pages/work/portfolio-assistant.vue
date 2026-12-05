<template>
	<CaseStudyArticle :page="assistantCaseStudyPage" />
</template>

<script setup lang="ts">
import CaseStudyArticle from '@/components/CaseStudyArticle.vue'
import { assistantCaseStudyPage } from '@/data/case-studies'
</script>
