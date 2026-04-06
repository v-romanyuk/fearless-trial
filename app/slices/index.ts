import { defineSliceZoneComponents } from '@prismicio/vue'
import type { Component } from 'vue'

export const sliceComponents = defineSliceZoneComponents({
  approach: defineAsyncComponent((): Promise<Component> => import('./Approach.vue')),
  outcomes: defineAsyncComponent((): Promise<Component> => import('./Outcomes.vue')),
  quote_block: defineAsyncComponent((): Promise<Component> => import('./QuoteBlock.vue'))
})
