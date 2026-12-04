<!-- TEMPLATE: default page layout shared by every page -->
<template>
  <div>
    <a href="#main" class="skip-link">Skip to main content</a>
    <HeaderNav />
    <main id="main" tabindex="-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
