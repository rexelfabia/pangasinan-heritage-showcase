<!-- PAGE: Home — hero + search + featured heritage grid -->
<script setup lang="ts">
import type { HeritageCategory } from '~/types/heritage'

useSeoMeta({ title: 'Discover Pangasinan' })

const { sites, categories, filter } = useHeritageSites()
const query = ref('')
const category = ref<HeritageCategory | ''>('')

// Results update live as the visitor types (no page reload, no server call)
const results = computed(() => filter(query.value, category.value))

function focusResults() {
  document.getElementById('sites')?.scrollIntoView()
}
</script>

<template>
  <div>
    <section class="hero on-dark">
      <div class="container hero__inner">
        <BaseText as="p" variant="eyebrow" class="hero__eyebrow">Province of Pangasinan</BaseText>
        <BaseText as="h1" variant="display" class="hero__title">
          Islands, lighthouses and hot springs, all in one province.
        </BaseText>
        <BaseText variant="lead" class="hero__lead">
          Explore the heritage sites that make Pangasinan unique, from the Hundred Islands of
          Alaminos to the century-old lighthouse of Bolinao.
        </BaseText>
        <div class="hero__search">
          <SearchForm
            v-model:query="query"
            v-model:category="category"
            :categories="categories"
            @submit="focusResults"
          />
        </div>
      </div>
    </section>

    <section id="sites" class="section container" aria-labelledby="sites-title">
      <BaseText as="h2" id="sites-title" variant="h1" class="section-title">Heritage sites</BaseText>
      <HeritageGrid :sites="results" :total="sites.length" feature-first />
    </section>
  </div>
</template>

<style scoped>
.hero {
  background: linear-gradient(160deg, var(--color-primary-900), var(--color-primary-700) 70%);
  color: var(--color-neutral-0);
  padding-block: var(--space-7) var(--space-6);
}
.hero :deep(.text) {
  color: inherit;
}
.hero__eyebrow {
  color: var(--color-accent-500) !important;
  margin-bottom: var(--space-3);
}
.hero__title {
  max-width: 20ch;
}
.hero__lead {
  max-width: 60ch;
  margin-top: var(--space-4);
  opacity: 0.95;
}
.hero__search {
  margin-top: var(--space-6);
  max-width: 52rem;
}
.hero__search :deep(.text) {
  color: var(--color-text);
}
.section-title {
  margin-bottom: var(--space-2);
}
</style>
