import {
  autoImportConfig,
  pagesConfig,
  typeScriptConfig
} from './.config'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxtjs/prismic'
  ],

  pages: pagesConfig,

  components: autoImportConfig.components,
  imports: autoImportConfig.scripts,

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      }
    }
  },

  css: [
    '@/assets/styles/main.css'
  ],

  experimental: {
    typedPages: true
  },

  compatibilityDate: '2025-07-15',

  typescript: typeScriptConfig,

  fonts: {
    families: [
      {
        name: 'Montserrat',
        weights: [400, 500, 600, 700, 800, 900]
      },
      {
        name: 'Montserrat Alternates',
        weights: [700, 800, 900]
      }
    ]
  },

  prismic: {
    endpoint: 'fearless-dev'
  }
})
