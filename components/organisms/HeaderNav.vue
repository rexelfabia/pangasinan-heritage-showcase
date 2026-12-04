<!--
  ORGANISM: HeaderNav
  Molecules used: NavItem  |  Atoms used: BaseIcon
  The site-wide header with logo and main navigation.
  Responsive:
    < 48rem (mobile)  -> logo + "Menu" button; links open in a full-width panel
    >= 48rem (tablet+) -> links shown inline, menu button hidden
  Accessibility: <nav aria-label>, button with aria-expanded/aria-controls,
  Escape closes the menu, menu closes automatically after navigating.
-->
<script setup lang="ts">
import type { IconName } from '~/components/atoms/BaseIcon.vue'

interface NavLink {
  to: string
  label: string
  icon?: IconName
}

withDefaults(defineProps<{ links?: NavLink[]; label?: string }>(), {
  label: 'Main',
  links: () => [
    { to: '/', label: 'Home' },
    { to: '/sites', label: 'Heritage Sites' },
    { to: '/about', label: 'About' },
    { to: '/design-system', label: 'Design System' }
  ]
})

const open = ref(false)
const menuId = useId() // unique id, so the header can be previewed twice on a page
const route = useRoute()

// Close the mobile menu whenever the page changes
watch(() => route.fullPath, () => (open.value = false))

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}
</script>

<template>
  <header class="header on-dark" @keydown="onKeydown">
    <div class="container header__bar">
      <NuxtLink to="/" class="header__brand">
        <img :src="useAsset('/favicon.svg')" alt="" width="32" height="32" />
        <span>Pangasinan <strong>Heritage</strong></span>
      </NuxtLink>

      <button
        type="button"
        class="header__toggle"
        :aria-expanded="open"
        :aria-controls="menuId"
        @click="open = !open"
      >
        <BaseIcon :name="open ? 'close' : 'menu'" :size="22" />
        <span>{{ open ? 'Close' : 'Menu' }}</span>
      </button>

      <nav :aria-label="label" class="header__nav" :class="{ 'is-open': open }">
        <ul :id="menuId" class="header__list">
          <NavItem v-for="link in links" :key="link.to" v-bind="link" />
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--color-primary-700);
  color: var(--color-neutral-0);
  box-shadow: var(--shadow-sm);
}

.header__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  min-height: 3.75rem;
}

.header__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap-target);
  color: inherit;
  text-decoration: none;
  font-size: var(--text-lg);
}

.header__toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap-target);
  padding: var(--space-2) var(--space-3);
  background: transparent;
  color: inherit;
  border: 2px solid rgb(255 255 255 / 0.6);
  border-radius: var(--radius-pill);
  font-weight: 600;
  cursor: pointer;
}

/* Mobile: panel hidden until opened */
.header__nav {
  display: none;
  flex-basis: 100%;
  padding-bottom: var(--space-3);
}
.header__nav.is-open {
  display: block;
}

.header__list {
  margin: 0;
  padding: 0;
  border-top: 1px solid rgb(255 255 255 / 0.2);
}

/* Tablet & desktop: inline navigation */
@media (min-width: 48rem) {
  .header__toggle {
    display: none;
  }
  .header__nav,
  .header__nav.is-open {
    display: block;
    flex-basis: auto;
    padding-bottom: 0;
  }
  .header__list {
    display: flex;
    gap: var(--space-1);
    border-top: 0;
  }
}
</style>
