<!--
  ATOM: BaseText (Typography)
  Separates the HTML element (`as`, for correct document outline and
  screen-reader navigation) from the visual style (`variant`).
  Example: an <h2> that looks like a small eyebrow label.
-->
<script setup lang="ts">
type Variant = 'display' | 'h1' | 'h2' | 'h3' | 'lead' | 'body' | 'small' | 'eyebrow'

const props = withDefaults(
  defineProps<{
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'
    variant?: Variant
    muted?: boolean
  }>(),
  { as: 'p', variant: 'body', muted: false }
)
</script>

<template>
  <component
    :is="props.as"
    :class="['text', `text--${props.variant}`, { 'text--muted': props.muted }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.text {
  margin: 0;
  color: var(--color-text);
}
.text--muted {
  color: var(--color-text-muted);
}

.text--display {
  font-family: var(--font-serif);
  font-size: var(--text-3xl);
  line-height: var(--leading-tight);
  font-weight: 700;
  letter-spacing: -0.01em;
}
.text--h1 {
  font-size: var(--text-2xl);
  line-height: var(--leading-tight);
  font-weight: 700;
}
.text--h2 {
  font-size: var(--text-xl);
  line-height: var(--leading-tight);
  font-weight: 700;
}
.text--h3 {
  font-size: var(--text-lg);
  line-height: 1.3;
  font-weight: 600;
}
.text--lead {
  font-size: var(--text-lg);
  line-height: var(--leading-normal);
}
.text--body {
  font-size: var(--text-base);
  line-height: var(--leading-normal);
}
.text--small {
  font-size: var(--text-sm);
  line-height: 1.5;
}
.text--eyebrow {
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent-700);
}
</style>
