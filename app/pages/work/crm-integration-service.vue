<template>
	<CaseStudyArticle :page="crmCaseStudyPage" />
</template>

<script setup lang="ts">
import CaseStudyArticle from '@/components/CaseStudyArticle.vue'
import { crmCaseStudyPage } from '@/data/case-studies'
</script>
