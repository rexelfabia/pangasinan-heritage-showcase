<!--
  ORGANISM: HeritageGrid
  Molecules used: HeritageCard  |  Atoms used: BaseText
  The responsive list of heritage sites. Receives sites as a prop, so it can
  show "all sites", "search results" or "sites in Bolinao" on any page.
  Responsive: CSS Grid with auto-fill + minmax(), so the column count is
  calculated from the available width — no breakpoints needed:
    ~360px phone  -> 1 column
    ~768px tablet -> 2 columns
    ~1152px desktop -> 3 columns
  With `featureFirst`, the first featured site spans the whole row and its
  card switches to the horizontal layout through its own container query.
-->
<script setup lang="ts">
import type { HeritageSite } from '~/types/heritage'

const props = withDefaults(
  defineProps<{
    sites: HeritageSite[]
    total?: number
    featureFirst?: boolean
    headingLevel?: 'h2' | 'h3' // card title level: h2 when the grid sits directly under the page h1
    emptyMessage?: string
  }>(),
  {
    featureFirst: false,
    headingLevel: 'h3',
    emptyMessage: 'No heritage sites match your search. Try another keyword or category.'
  }
)

const statusText = computed(() => {
  const shown = props.sites.length
  const total = props.total ?? shown
  return shown === total
    ? `Showing all ${total} heritage sites`
    : `Showing ${shown} of ${total} heritage sites`
})
</script>

<template>
  <div class="grid-wrap">
    <!-- Polite live region: screen readers announce the new count after filtering -->
    <BaseText variant="small" muted role="status" aria-live="polite" class="grid__status">
      {{ statusText }}
    </BaseText>

    <ul v-if="sites.length" class="grid" role="list">
      <li
        v-for="(site, i) in sites"
        :key="site.slug"
        class="grid__item"
        :class="{ 'grid__item--featured': featureFirst && i === 0 && site.featured }"
      >
        <HeritageCard :site="site" :heading-level="headingLevel" />
      </li>
    </ul>

    <BaseText v-else class="grid__empty">{{ emptyMessage }}</BaseText>
  </div>
</template>

<style scoped>
.grid__status {
  margin-bottom: var(--space-4);
}

.grid {
  display: grid;
  /* min(100%, 18rem) prevents overflow on screens narrower than 18rem */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
  gap: var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}

.grid__item--featured {
  grid-column: 1 / -1;
}

.grid__empty {
  padding: var(--space-6);
  text-align: center;
  background: var(--color-bg-alt);
  border-radius: var(--radius-lg);
}
</style>
