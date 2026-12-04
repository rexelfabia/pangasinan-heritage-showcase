<!--
  ATOM: BaseButton
  One button for the whole site. Renders a <NuxtLink> when `to` is given
  (navigation) and a native <button> otherwise (actions), so the correct
  semantics are always used.
-->
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'md' | 'lg'
    to?: string
    type?: 'button' | 'submit' | 'reset'
    block?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button', block: false }
)

const classes = computed(() => [
  'btn',
  `btn--${props.variant}`,
  `btn--${props.size}`,
  { 'btn--block': props.block }
])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <button v-else :type="type" :class="classes">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--tap-target); /* 44px touch target */
  padding: var(--space-2) var(--space-5);
  border: 2px solid transparent;
  border-radius: var(--radius-pill);
  font-weight: 600;
  font-size: var(--text-base);
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.btn--primary {
  background: var(--color-primary-700);
  color: var(--color-neutral-0);
}
.btn--primary:hover {
  background: var(--color-primary-900);
}

.btn--secondary {
  background: var(--color-neutral-0);
  color: var(--color-primary-700);
  border-color: var(--color-primary-700);
}
.btn--secondary:hover {
  background: var(--color-primary-100);
}

.btn--ghost {
  background: transparent;
  color: var(--color-primary-700);
  padding-inline: var(--space-3);
}
.btn--ghost:hover {
  background: var(--color-primary-100);
}

.btn--lg {
  min-height: 3.25rem;
  font-size: var(--text-lg);
  padding-inline: var(--space-6);
}

/* Full width on small screens when `block` is set */
.btn--block {
  width: 100%;
}
@media (min-width: 40rem) {
  .btn--block {
    width: auto;
  }
}
</style>
