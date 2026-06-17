export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', '@nuxtjs/google-fonts'],
  css: [
    'primeicons/primeicons.css',
    '~/assets/css/main.css'
  ],
  googleFonts: {
    families: {
      Orbitron: [500, 600, 700, 800],
      Inter: [400, 500, 600, 700]
    },
    display: 'swap'
  },
  runtimeConfig: {
    public: {
      rawgApiKey: process.env.NUXT_PUBLIC_RAWG_API_KEY || '4050bd5c82654bb6bba8ffafcdbb9d66',
      newsApiKey: process.env.NUXT_PUBLIC_NEWS_API_KEY || '14471e2730124126bd6a1ded905e8783'
    }
  },
  routeRules: {
    '/admin': { ssr: false },
    '/admin/**': { ssr: false }
  }
})
