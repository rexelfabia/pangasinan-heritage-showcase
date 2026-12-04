<!--
  ORGANISM: SiteFooter
  Atoms used: BaseText
  Site-wide footer. Columns stack on mobile and sit side by side from 40rem.
-->
<template>
  <footer class="footer on-dark">
    <div class="container footer__inner">
      <div>
        <BaseText as="p" variant="h3" class="footer__title">Pangasinan Heritage</BaseText>
        <BaseText variant="small" class="footer__text">
          A digital showcase of the province's natural, historic and cultural treasures.
        </BaseText>
      </div>
      <div>
        <BaseText as="h2" variant="eyebrow" class="footer__eyebrow">Explore</BaseText>
        <ul class="footer__links">
          <li><NuxtLink to="/sites">All heritage sites</NuxtLink></li>
          <li><NuxtLink to="/about">About this project</NuxtLink></li>
          <li><NuxtLink to="/design-system">Design system</NuxtLink></li>
        </ul>
      </div>
    </div>
    <div class="container">
      <BaseText variant="small" class="footer__copy">
        Academic project for Urdaneta City University, CITE. Illustrations are original SVG artwork.
      </BaseText>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-8);
  padding-block: var(--space-6) var(--space-4);
  background: var(--color-primary-900);
  color: var(--color-neutral-0);
}
.footer :deep(.text) {
  color: inherit;
}
.footer__eyebrow {
  color: var(--color-accent-500) !important;
  margin-bottom: var(--space-2);
}
.footer__inner {
  display: grid;
  gap: var(--space-5);
}
@media (min-width: 40rem) {
  .footer__inner {
    grid-template-columns: 2fr 1fr;
  }
}
.footer__links {
  margin: 0;
  padding: 0;
  list-style: none;
}
.footer__links a {
  display: inline-block;
  padding-block: var(--space-2);
  color: var(--color-neutral-0);
}
.footer__copy {
  margin-top: var(--space-5);
  padding-top: var(--space-4);
  border-top: 1px solid rgb(255 255 255 / 0.2);
  opacity: 0.85;
}
</style>
