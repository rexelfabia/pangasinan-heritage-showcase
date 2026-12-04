// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },

  // Atomic Design folders (atoms/, molecules/, organisms/) are auto-imported
  // WITHOUT a folder prefix, so <BaseButton> works instead of <AtomsBaseButton>.
  components: [{ path: '~/components', pathPrefix: false }],

  // Design tokens load first, then global base styles.
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s · Pangasinan Heritage',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Discover the heritage sites of Pangasinan: Hundred Islands, Cape Bolinao Lighthouse, Balungao Hot Spring and more.'
        },
        { name: 'theme-color', content: '#0b4f6c' }
      ]
      // The favicon link is added in app.vue so it respects the base URL
    }
  },

  // Static (JAMstack) output: `npm run generate` pre-renders every page to HTML.
  // crawlLinks follows <NuxtLink>s so every /sites/[slug] page is generated too.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/']
    }
  }
})
