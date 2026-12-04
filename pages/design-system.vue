<!-- PAGE: Living style guide — every atom, molecule and organism rendered with real data -->
<script setup lang="ts">
import type { HeritageCategory } from '~/types/heritage'

useSeoMeta({ title: 'Design System' })

const { sites, categories, filter } = useHeritageSites()
const query = ref('Bolinao')
const category = ref<HeritageCategory | ''>('')
const demoResults = computed(() => filter(query.value, category.value))

const colorTokens = [
  { name: '--color-primary-900', value: '#062F42', note: 'Header, footer', dark: true },
  { name: '--color-primary-700', value: '#0B4F6C', note: 'Brand, buttons', dark: true },
  { name: '--color-primary-500', value: '#157A9E', note: 'Links', dark: true },
  { name: '--color-primary-100', value: '#E3F2F8', note: 'Tinted surfaces' },
  { name: '--color-accent-500', value: '#F2B441', note: 'Highlights, focus' },
  { name: '--color-accent-700', value: '#8A5A00', note: 'Gold text', dark: true },
  { name: '--color-neutral-900', value: '#1B2430', note: 'Body text', dark: true },
  { name: '--color-neutral-700', value: '#4A5563', note: 'Muted text', dark: true },
  { name: '--color-neutral-300', value: '#C9D1DA', note: 'Borders' },
  { name: '--color-neutral-100', value: '#F4F6F8', note: 'Alt background' }
]

const icons = ['search', 'pin', 'menu', 'close', 'arrow', 'wave', 'landmark', 'spring', 'church', 'clock'] as const
</script>

<template>
  <div class="container section">
    <BaseText as="h1" variant="h1">Design System</BaseText>
    <BaseText variant="lead" muted class="ds-intro">
      A living style guide of the components that build this site, organized by Atomic Design level.
    </BaseText>

    <!-- ================= ATOMS ================= -->
    <DocSection id="color-tokens" level="Atom" title="Color Tokens"
      usage="Every color on the site comes from these CSS custom properties. Components reference the token, never a raw hex value.">
      <div class="ds-swatches">
        <TokenSwatch v-for="t in colorTokens" :key="t.name" v-bind="t" />
      </div>
    </DocSection>

    <DocSection id="typography" level="Atom" title="Typography"
      usage="BaseText separates the HTML element (as) from the visual style (variant), keeping a correct heading outline.">
      <div class="ds-stack">
        <BaseText as="p" variant="eyebrow">Eyebrow · Province of Pangasinan</BaseText>
        <BaseText as="p" variant="display">Display · Hundred Islands</BaseText>
        <BaseText as="p" variant="h1">Heading 1 · Cape Bolinao Lighthouse</BaseText>
        <BaseText as="p" variant="h2">Heading 2 · Balungao Hot Spring</BaseText>
        <BaseText as="p" variant="h3">Heading 3 · Manaoag Basilica</BaseText>
        <BaseText variant="lead">Lead · Explore the heritage sites that make Pangasinan unique.</BaseText>
        <BaseText>Body · The Hundred Islands are a group of limestone islands off the coast of Alaminos City.</BaseText>
        <BaseText variant="small" muted>Small, muted · Best time to visit: November to May</BaseText>
      </div>
    </DocSection>

    <DocSection id="button" level="Atom" title="Button"
      usage="Use primary for the single main action in a section, secondary for alternatives and ghost for low-emphasis actions.">
      <div class="ds-row">
        <BaseButton>Primary</BaseButton>
        <BaseButton variant="secondary">Secondary</BaseButton>
        <BaseButton variant="ghost">Ghost</BaseButton>
        <BaseButton size="lg">Large <BaseIcon name="arrow" /></BaseButton>
      </div>
    </DocSection>

    <DocSection id="icon" level="Atom" title="Icon"
      usage="Inline SVG icons that inherit text color. Decorative by default; pass a label when the icon stands alone.">
      <div class="ds-row ds-icons">
        <span v-for="i in icons" :key="i" class="ds-icon">
          <BaseIcon :name="i" :size="28" />
          <code>{{ i }}</code>
        </span>
      </div>
    </DocSection>

    <DocSection id="image" level="Atom" title="Image"
      usage="Lazy-loaded image with required alt text and reserved dimensions to prevent layout shift.">
      <div class="ds-image">
        <BaseImage :src="sites[0].image" :alt="sites[0].imageAlt" rounded />
      </div>
    </DocSection>

    <!-- ================= MOLECULES ================= -->
    <DocSection id="heritage-card" level="Molecule" title="Heritage Card"
      usage="Used only for tourist-site previews inside a HeritageGrid. Narrow containers stack the card; wide containers place image and text side by side.">
      <div class="ds-cards">
        <div class="ds-card-narrow"><HeritageCard :site="sites[1]" /></div>
        <div class="ds-card-wide"><HeritageCard :site="sites[0]" /></div>
      </div>
    </DocSection>

    <DocSection id="search-form" level="Molecule" title="Search Form"
      usage="Placed above a HeritageGrid to filter sites by keyword and category. Bound with v-model so the page owns the results.">
      <SearchForm v-model:query="query" v-model:category="category" :categories="categories" />
      <BaseText variant="small" muted class="ds-note">{{ demoResults.length }} sites match “{{ query }}”.</BaseText>
    </DocSection>

    <DocSection id="nav-item" level="Molecule" title="Navigation Item"
      usage="A single link inside HeaderNav. The link for the current page is marked with aria-current and a gold indicator.">
      <ul class="ds-nav on-dark">
        <NavItem to="/design-system" label="Current page" />
        <NavItem to="/sites" label="Heritage Sites" />
        <NavItem to="/about" label="About" />
      </ul>
    </DocSection>

    <!-- ================= ORGANISMS ================= -->
    <DocSection id="heritage-grid" level="Organism" title="Heritage Grid"
      usage="The main listing of heritage sites on the Home and Heritage Sites pages. Columns are calculated from available width.">
      <HeritageGrid :sites="sites.slice(0, 3)" />
    </DocSection>

    <DocSection id="header-navigation" level="Organism" title="Header Navigation"
      usage="Site-wide header placed once in the default layout. Collapses into a menu button below 48rem.">
      <div class="ds-header">
        <HeaderNav label="Main (preview)" />
      </div>
    </DocSection>

    <DocSection id="site-footer" level="Organism" title="Site Footer"
      usage="Site-wide footer placed once in the default layout, after the main content.">
      <div class="ds-footer">
        <SiteFooter />
      </div>
    </DocSection>
  </div>
</template>

<style scoped>
.ds-intro {
  margin-block: var(--space-2) var(--space-4);
}
.ds-swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9.5rem, 1fr));
  gap: var(--space-3);
}
.ds-stack {
  display: grid;
  gap: var(--space-3);
}
.ds-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}
.ds-icons {
  gap: var(--space-4);
}
.ds-icon {
  display: grid;
  justify-items: center;
  gap: var(--space-1);
  min-width: 4.5rem;
  color: var(--color-primary-700);
}
.ds-icon code {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
.ds-image {
  max-width: 28rem;
}
.ds-cards {
  display: grid;
  gap: var(--space-5);
}
@media (min-width: 64rem) {
  .ds-cards {
    grid-template-columns: 20rem 1fr;
    align-items: start;
  }
}
.ds-note {
  margin-top: var(--space-3);
}
.ds-nav {
  margin: 0;
  padding: 0;
  background: var(--color-primary-700);
  border-radius: var(--radius-md);
  overflow: hidden;
}
@media (min-width: 48rem) {
  .ds-nav {
    display: flex;
    padding-inline: var(--space-2);
  }
}
.ds-footer :deep(.footer) {
  margin-top: 0;
  border-radius: var(--radius-md);
}
.ds-header :deep(.header) {
  position: static;
  border-radius: var(--radius-md);
}
</style>
