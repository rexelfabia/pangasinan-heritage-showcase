<!-- PAGE: All heritage sites — reuses SearchForm + HeritageGrid with no new components -->
<script setup lang="ts">
import type { HeritageCategory } from '~/types/heritage'

useSeoMeta({ title: 'Heritage Sites' })

const { sites, categories, filter } = useHeritageSites()
const query = ref('')
const category = ref<HeritageCategory | ''>('')
const results = computed(() => filter(query.value, category.value))
</script>

<template>
  <div class="section container">
    <BaseText as="h1" variant="h1">All heritage sites</BaseText>
    <BaseText variant="lead" muted class="intro">
      Search by town, keyword or category to plan your trip around Pangasinan.
    </BaseText>
    <div class="search">
      <SearchForm v-model:query="query" v-model:category="category" :categories="categories" />
    </div>
    <HeritageGrid :sites="results" :total="sites.length" heading-level="h2" />
  </div>
</template>

<style scoped>
.intro {
  margin-top: var(--space-2);
}
.search {
  margin-block: var(--space-5);
}
</style>
