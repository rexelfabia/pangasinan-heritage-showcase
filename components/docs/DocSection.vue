<!-- Documentation helper (not part of the public UI): frames one component on /design-system -->
<script setup lang="ts">
defineProps<{ id: string; level: 'Atom' | 'Molecule' | 'Organism'; title: string; usage: string }>()
</script>

<template>
  <section :id="id" class="doc" :aria-labelledby="`${id}-title`">
    <BaseText as="p" variant="eyebrow">{{ level }}</BaseText>
    <BaseText :id="`${id}-title`" as="h2" variant="h2">{{ title }}</BaseText>
    <BaseText muted class="doc__usage">{{ usage }}</BaseText>
    <div class="doc__preview" :data-preview="id">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.doc {
  padding-block: var(--space-6);
  border-top: 1px solid var(--color-border);
}
.doc__usage {
  margin-block: var(--space-2) var(--space-4);
  max-width: 65ch;
}
.doc__preview {
  padding: var(--space-5);
  background: var(--color-bg-alt);
  border-radius: var(--radius-lg);
}
</style>
