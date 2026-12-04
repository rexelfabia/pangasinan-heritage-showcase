<!-- Documentation helper: renders one color token with its value -->
<script setup lang="ts">
defineProps<{ name: string; value: string; note?: string; dark?: boolean }>()
</script>

<template>
  <figure class="swatch">
    <div class="swatch__chip" :style="{ background: `var(${name})` }" :class="{ 'swatch__chip--dark': dark }">
      Aa
    </div>
    <figcaption>
      <code>{{ name }}</code>
      <span class="swatch__value">{{ value }}</span>
      <span v-if="note" class="swatch__note">{{ note }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.swatch {
  margin: 0;
  background: var(--color-bg);
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--color-border);
  font-size: var(--text-sm);
}
.swatch__chip {
  height: 4.5rem;
  display: grid;
  place-items: center;
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-neutral-900);
}
.swatch__chip--dark {
  color: var(--color-neutral-0);
}
figcaption {
  display: grid;
  gap: 2px;
  padding: var(--space-2) var(--space-3);
}
code {
  font-size: var(--text-xs);
  font-weight: 600;
}
.swatch__value,
.swatch__note {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}
</style>
