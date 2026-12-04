<!--
  MOLECULE: SearchForm
  Atoms used: BaseIcon, BaseButton
  Lets visitors filter heritage sites by keyword and category.
  Uses v-model (two-way binding), so the parent page owns the data and the
  form stays reusable on any page that lists sites.
  Responsive: container query. Narrow -> fields stacked full-width;
  wide (>= 36rem) -> keyword, category and button on one row.
-->
<script setup lang="ts">
import type { HeritageCategory } from '~/types/heritage'

const query = defineModel<string>('query', { default: '' })
const category = defineModel<HeritageCategory | ''>('category', { default: '' })

withDefaults(
  defineProps<{
    categories?: HeritageCategory[]
    label?: string
  }>(),
  {
    categories: () => ['Nature', 'Landmark', 'Faith', 'Wellness'],
    label: 'Search heritage sites'
  }
)

const emit = defineEmits<{ submit: [] }>()

// Unique ids so the form can appear more than once on a page
const id = useId()
</script>

<template>
  <div class="search-wrap">
    <form class="search" role="search" :aria-label="label" @submit.prevent="emit('submit')">
      <div class="search__field search__field--grow">
        <label :for="`${id}-q`" class="search__label">Keyword</label>
        <div class="search__input-wrap">
          <BaseIcon name="search" class="search__icon" />
          <input
            :id="`${id}-q`"
            v-model="query"
            class="search__input"
            type="search"
            name="q"
            placeholder="e.g. Bolinao, islands, church"
            autocomplete="off"
          />
        </div>
      </div>

      <div class="search__field">
        <label :for="`${id}-c`" class="search__label">Category</label>
        <select :id="`${id}-c`" v-model="category" class="search__input" name="category">
          <option value="">All categories</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>

      <BaseButton type="submit" class="search__submit">Search</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.search-wrap {
  container-type: inline-size;
  --color-focus: var(--color-primary-900); /* white form: navy ring even inside dark sections */
}

.search {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-4);
  background: var(--color-bg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.search__field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.search__label {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text);
}

.search__input-wrap {
  position: relative;
}
.search__icon {
  position: absolute;
  left: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  pointer-events: none;
}
.search__input-wrap .search__input {
  padding-left: 2.5rem;
}

.search__input {
  width: 100%;
  min-height: var(--tap-target);
  padding: var(--space-2) var(--space-3);
  border: 2px solid var(--color-neutral-700); /* 7.4:1 - visible input boundary (WCAG 1.4.11) */
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  font-size: var(--text-base); /* 16px prevents iOS auto-zoom on focus */
}
.search__input:focus-visible {
  border-color: var(--color-primary-700);
}

.search__submit {
  width: 100%;
}

/* ---- Wide container: single row ---- */
@container (min-width: 36rem) {
  .search {
    grid-template-columns: 1fr 12rem auto;
    align-items: end;
  }
  .search__submit {
    width: auto;
  }
}
</style>
