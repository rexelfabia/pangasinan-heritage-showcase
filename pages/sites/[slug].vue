<!-- PAGE: Heritage site detail — one static HTML page is generated per site -->
<script setup lang="ts">
const route = useRoute()
const { getBySlug, sites } = useHeritageSites()

const site = getBySlug(String(route.params.slug))
if (!site) {
  throw createError({ statusCode: 404, statusMessage: 'Heritage site not found', fatal: true })
}

useSeoMeta({ title: site.name, description: site.summary })

// "More in this town": reuses the same HeritageGrid organism
const related = sites.filter((s) => s.town === site.town && s.slug !== site.slug)
</script>

<template>
  <article v-if="site">
    <div class="container section detail">
      <div class="detail__media">
        <BaseImage :src="site.image" :alt="site.imageAlt" :width="960" :height="600" priority rounded />
      </div>

      <div class="detail__body">
        <BaseText as="p" variant="eyebrow">{{ site.category }}</BaseText>
        <BaseText as="h1" variant="h1">{{ site.name }}</BaseText>
        <BaseText variant="small" muted class="detail__meta">
          <BaseIcon name="pin" :size="16" /> {{ site.town }}, Pangasinan
        </BaseText>
        <BaseText variant="lead">{{ site.description }}</BaseText>

        <BaseText as="h2" variant="h3" class="detail__subhead">Highlights</BaseText>
        <ul class="detail__list">
          <li v-for="h in site.highlights" :key="h">{{ h }}</li>
        </ul>

        <BaseText variant="small" class="detail__meta">
          <BaseIcon name="clock" :size="16" /> <strong>Best time to visit:</strong>&nbsp;{{ site.bestTime }}
        </BaseText>

        <BaseButton to="/sites" variant="secondary">Back to all sites</BaseButton>
      </div>
    </div>

    <section v-if="related.length" class="container section" aria-labelledby="related-title">
      <BaseText as="h2" id="related-title" variant="h2" class="related-title">
        More in {{ site.town }}
      </BaseText>
      <HeritageGrid :sites="related" />
    </section>
  </article>
</template>

<style scoped>
.detail {
  display: grid;
  gap: var(--space-5);
}
@media (min-width: 64rem) {
  .detail {
    grid-template-columns: 1.1fr 1fr;
    align-items: start;
    gap: var(--space-7);
  }
}
.detail__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
}
.detail__meta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}
.detail__subhead {
  margin-top: var(--space-3);
}
.detail__list {
  margin: 0;
  padding-left: var(--space-5);
}
.related-title {
  margin-bottom: var(--space-2);
}
</style>
