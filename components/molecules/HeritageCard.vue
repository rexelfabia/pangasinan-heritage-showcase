<!--
  MOLECULE: HeritageCard
  Atoms used: BaseImage, BaseText, BaseIcon
  Displays one tourist-site preview inside a HeritageGrid.
  Responsive: uses a CONTAINER QUERY, so the card reacts to the width of
  the space it is placed in (not the screen). Narrow -> stacked;
  wide (>= 30rem, e.g. the featured slot) -> image left, text right.
-->
<script setup lang="ts">
import type { HeritageSite } from '~/types/heritage'

const props = withDefaults(
  defineProps<{
    site: HeritageSite
    headingLevel?: 'h2' | 'h3'
  }>(),
  { headingLevel: 'h3' }
)

const categoryIcon = {
  Nature: 'wave',
  Landmark: 'landmark',
  Faith: 'church',
  Wellness: 'spring'
} as const
</script>

<template>
  <div class="card-wrap">
    <article class="card">
      <BaseImage
        class="card__image"
        :src="props.site.image"
        :alt="props.site.imageAlt"
        :width="640"
        :height="400"
      />
      <div class="card__body">
        <BaseText as="span" variant="eyebrow" class="card__category">
          <BaseIcon :name="categoryIcon[props.site.category]" :size="14" />
          {{ props.site.category }}
        </BaseText>

        <BaseText :as="props.headingLevel" variant="h3" class="card__title">
          <!-- The whole card is clickable through this one link (stretched link pattern),
               so screen readers hear one clear link name instead of several. -->
          <NuxtLink :to="`/sites/${props.site.slug}`" class="card__link">
            {{ props.site.name }}
          </NuxtLink>
        </BaseText>

        <BaseText variant="small" muted class="card__town">
          <BaseIcon name="pin" :size="16" />
          {{ props.site.town }}, Pangasinan
        </BaseText>

        <BaseText variant="body" class="card__summary">
          {{ props.site.summary }}
        </BaseText>

        <span class="card__cta" aria-hidden="true">
          Explore <BaseIcon name="arrow" :size="18" />
        </span>
      </div>
    </article>
  </div>
</template>

<style scoped>
/* The wrapper becomes a query container for the card inside it */
.card-wrap {
  container-type: inline-size;
  height: 100%;
}

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}
.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
/* Show the focus ring on the whole card when the inner link has keyboard focus */
.card:focus-within {
  outline: 3px solid var(--color-focus);
  outline-offset: 2px;
}

.card__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  flex: 1;
}

.card__category,
.card__town {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}

.card__link {
  color: var(--color-text);
  text-decoration: none;
}
.card__link:focus-visible {
  outline: none; /* ring is drawn on .card instead */
}
/* Stretched link: covers the whole card so it is one big tap target */
.card__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.card__summary {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card__cta {
  margin-top: auto;
  padding-top: var(--space-2);
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-weight: 600;
  color: var(--color-primary-700);
}

/* ---- Wide container: horizontal layout ---- */
@container (min-width: 30rem) {
  .card {
    flex-direction: row;
  }
  .card__image {
    width: 45%;
    aspect-ratio: auto !important;
    height: 100%;
    min-height: 16rem;
  }
  .card__body {
    padding: var(--space-5);
    justify-content: center;
  }
  .card__summary {
    -webkit-line-clamp: 5;
  }
}
</style>
