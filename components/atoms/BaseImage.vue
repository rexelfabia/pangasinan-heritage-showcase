<!--
  ATOM: BaseImage
  Performance-safe image for slow 3G/4G connections:
  - `alt` is REQUIRED (WCAG 1.1.1). Use alt="" only for purely decorative images.
  - width/height + aspect-ratio reserve space -> no layout shift (CLS).
  - loading="lazy" by default; set `priority` for the hero image so it loads first (LCP).
  - decoding="async" keeps the main thread free while the image decodes.
-->
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    width?: number
    height?: number
    ratio?: string
    priority?: boolean
    rounded?: boolean
  }>(),
  { width: 800, height: 500, ratio: '16 / 10', priority: false, rounded: false }
)

// Prefix with the site's base URL so images also load on GitHub Pages sub-folders
const url = computed(() => useAsset(props.src))
</script>

<template>
  <img
    class="image"
    :class="{ 'image--rounded': props.rounded }"
    :src="url"
    :alt="props.alt"
    :width="props.width"
    :height="props.height"
    :loading="props.priority ? 'eager' : 'lazy'"
    :fetchpriority="props.priority ? 'high' : 'auto'"
    decoding="async"
    :style="{ aspectRatio: props.ratio }"
  />
</template>

<style scoped>
.image {
  width: 100%;
  height: auto;
  object-fit: cover;
  background: var(--color-primary-100); /* placeholder color while loading */
}
.image--rounded {
  border-radius: var(--radius-md);
}
</style>
