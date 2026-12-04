<!--
  MOLECULE: NavItem
  Atoms used: BaseIcon (optional)
  One link inside HeaderNav. NuxtLink automatically adds aria-current="page"
  to the link of the current page, which screen readers announce.
  Responsive: on mobile it is a full-width row (48px tall tap target);
  from 48rem (tablet) it becomes an inline tab with an underline indicator.
-->
<script setup lang="ts">
import type { IconName } from '~/components/atoms/BaseIcon.vue'

defineProps<{
  to: string
  label: string
  icon?: IconName
}>()
</script>

<template>
  <li class="nav-item">
    <NuxtLink :to="to" class="nav-item__link" active-class="is-active" exact-active-class="is-exact">
      <BaseIcon v-if="icon" :name="icon" :size="18" />
      <span>{{ label }}</span>
    </NuxtLink>
  </li>
</template>

<style scoped>
.nav-item {
  list-style: none;
}

.nav-item__link {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 3rem;
  padding: var(--space-2) var(--space-4);
  color: var(--color-neutral-0);
  text-decoration: none;
  font-weight: 500;
  border-left: 4px solid transparent;
}
.nav-item__link:focus-visible {
  outline-offset: -3px;
}
.nav-item__link:hover {
  background: rgb(255 255 255 / 0.1);
}
.nav-item__link.is-exact {
  border-left-color: var(--color-accent-500);
  font-weight: 700;
}

@media (min-width: 48rem) {
  .nav-item__link {
    min-height: var(--tap-target);
    padding: var(--space-2) var(--space-3);
    border-left: 0;
    border-bottom: 3px solid transparent;
    border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  }
  .nav-item__link.is-exact {
    border-bottom-color: var(--color-accent-500);
  }
}
</style>
