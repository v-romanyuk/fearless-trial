import {
  pagesConfig,
  typeScriptConfig
} from './.config'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts'
  ],

  pages: pagesConfig,

  devtools: { enabled: true },

  css: [
    '@/assets/styles/main.css'
  ],

  experimental: {
    typedPages: true
  },

  compatibilityDate: '2025-07-15',
  typescript: typeScriptConfig
})
