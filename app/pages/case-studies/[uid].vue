<script lang="ts" setup>
import type { RichTextField } from '@prismicio/client'

const route = useRoute('case-studies-uid')
const uid = computed(() => route.params.uid)

const { client } = usePrismic()

const { data: caseStudy } = await useAsyncData(
  `case-study-${uid.value}`,
  () => client.getByUID<TCaseStudyDocument>('case_study', uid.value)
)

if (!caseStudy.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Case study not found'
  })
}

const doc = computed(() => caseStudy.value!.data)

function richTextPreview (field: RichTextField): string {
  const node = field[0]
  return node && 'text' in node ? node.text : ''
}

useHead({
  title: computed(() => richTextPreview(doc.value.title) || 'Case Study'),
  meta: [{ name: 'description', content: computed(() => richTextPreview(doc.value.hero_summary)) }]
})
</script>

<template>
  <main id="main-content" class="case-study">
    <CaseStudyHero
      :title="doc.title"
      :summary="doc.hero_summary"
      :image="doc.hero_image"
      :market="doc.market"
      :stat-value="doc.stat_value"
      :stat-label="doc.stat_label"
      :service-lines="doc.service_lines"
      :solutions="doc.solutions"
    />

    <CaseStudyBody :slices="doc.body" />
  </main>
</template>

