<script setup lang="ts">
useSeoMeta({ title: 'About' })
</script>

<template>
  <div class="container section about">
    <BaseText as="h1" variant="h1">About this project</BaseText>
    <BaseText variant="lead">
      The Pangasinan Heritage Digital Showcase promotes cultural awareness and tourism for the
      province's most iconic sites.
    </BaseText>
    <BaseText>
      The site is built with Nuxt 3 and generated as static HTML, so pages load quickly even on
      slow mobile data. Its interface is assembled from a small library of reusable components
      organized with Brad Frost's Atomic Design methodology: atoms, molecules, organisms,
      templates and pages.
    </BaseText>
    <BaseText>
      It follows WCAG 2.1 AA guidelines: sufficient color contrast, keyboard navigation, visible
      focus indicators, descriptive alternative text and a skip link.
    </BaseText>
    <div class="about__actions">
      <BaseButton to="/sites">Browse heritage sites</BaseButton>
      <BaseButton to="/design-system" variant="secondary">View the design system</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.about {
  display: grid;
  gap: var(--space-4);
  max-width: 48rem;
}
.about__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
</style>
