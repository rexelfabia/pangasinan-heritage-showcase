<!--
  ATOM: BaseIcon
  Inline SVG icons (no icon font, no extra HTTP request).
  - Decorative by default (aria-hidden) because icons usually sit next to text.
  - Pass `label` when the icon is the ONLY content, e.g. an icon-only button.
  - Uses currentColor, so it inherits the text color of its parent.
-->
<script lang="ts">
export const ICONS = {
  search: 'M11 4a7 7 0 1 0 4.2 12.6l4.1 4.1 1.4-1.4-4.1-4.1A7 7 0 0 0 11 4Zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z',
  menu: 'M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z',
  close: 'm6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z',
  arrow: 'M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3 1.4-1.4Z',
  wave: 'M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2v2c-2.5 0-2.5-2-5-2s-2.5 2-5 2-2.5-2-5-2-2.5 2-5 2v-2Zm0-5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2v2c-2.5 0-2.5-2-5-2s-2.5 2-5 2-2.5-2-5-2-2.5 2-5 2v-2Z',
  landmark: 'M12 2 3 7v2h18V7l-9-5ZM5 11v7h2v-7H5Zm4 0v7h2v-7H9Zm4 0v7h2v-7h-2Zm4 0v7h2v-7h-2ZM3 20v2h18v-2H3Z',
  spring: 'M8 3c-1 1.3-1 2.7 0 4s1 2.7 0 4h2c1-1.3 1-2.7 0-4s-1-2.7 0-4H8Zm5 0c-1 1.3-1 2.7 0 4s1 2.7 0 4h2c1-1.3 1-2.7 0-4s-1-2.7 0-4h-2ZM3 14h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2Z',
  church: 'M11 1h2v2h2v2h-2v2.3l5 3.2V22h-4v-5a2 2 0 1 0-4 0v5H6V10.5l5-3.2V5H9V3h2V1Z',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-1 3v6l5 3 1-1.7-4-2.4V7h-2Z'
} as const

export type IconName = keyof typeof ICONS
</script>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    name: IconName
    size?: number | string
    label?: string
  }>(),
  { size: 20 }
)

const path = computed(() => ICONS[props.name])
</script>

<template>
  <svg
    class="icon"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="currentColor"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
    focusable="false"
  >
    <path :d="path" />
  </svg>
</template>

<style scoped>
.icon {
  flex-shrink: 0;
  display: inline-block;
  vertical-align: middle;
}
</style>
