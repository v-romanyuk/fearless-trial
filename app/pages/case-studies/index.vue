<script lang="ts" setup>
const { client } = usePrismic()

const { data: caseStudies } = await useAsyncData(
  'case-studies',
  () => client.getAllByType('case_study', {
    orderings: [{ field: 'document.first_publication_date', direction: 'desc' }]
  })
)

useHead({
  title: 'Case Studies — Fearless'
})
</script>

<template>
  <main class="index-page">
    <div class="container">
      <header class="index-page__header">
        <p class="text-eyebrow">Case Studies</p>

        <h1 class="index-page__title text-heading-display">Our Work</h1>

        <p class="index-page__subtitle">
          Explore how we partner with government agencies to build technology that serves people.
        </p>
      </header>

      <div v-if="caseStudies?.length" id="main-content" class="index-page__grid">
        <NuxtLink
          v-for="study in caseStudies"
          :key="study.id"
          :to="`/case-studies/${study.uid}`"
          class="study-card"
        >
          <PrismicImage
            v-if="study.data.hero_image?.url"
            :field="study.data.hero_image"
            class="study-card__image"
            loading="lazy"
          />
          <div class="study-card__content">
            <span v-if="study.data.market" class="study-card__market">
              {{ study.data.market }}
            </span>
            <h2 class="study-card__title">
              {{ study.data.title?.[0]?.text }}
            </h2>
            <p v-if="study.data.hero_summary?.[0]?.text" class="study-card__summary">
              {{ study.data.hero_summary[0].text }}
            </p>
          </div>
        </NuxtLink>
      </div>

      <p v-else class="index-page__empty">
        No case studies found.
      </p>
    </div>
  </main>
</template>

<style scoped>
.index-page {
  padding-top: clamp(80px, 12vw, 140px);
  padding-bottom: var(--space-2xl);
  min-height: 100vh;
}

.index-page__header {
  margin-bottom: var(--space-xl);
}

.index-page__title {
  margin-bottom: var(--space-sm);
}

.index-page__subtitle {
  color: var(--color-purple-wash);
  max-width: 520px;
}

.index-page__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  gap: var(--space-md);
}

.index-page__empty {
  color: var(--color-purple-wash);
  font-size: 0.875rem;
}

/* ─── Study card ─── */

.study-card {
  display: block;
  text-decoration: none;
  border: 1px solid color-mix(in srgb, var(--color-white) 7%, transparent);
  background: color-mix(in srgb, var(--color-white) 3%, transparent);
  overflow: hidden;
  transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;
}

.study-card:hover {
  transform: translateY(-3px);
  background: var(--color-purple-dark);
}

.study-card__image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
  filter: brightness(0.85);
  transition: filter 0.2s ease;
}

.study-card:hover .study-card__image {
  filter: brightness(1);
}

.study-card__content {
  padding: var(--space-md);
}

.study-card__market {
  display: inline-block;
  font-size: 0.5625rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-teal);
  margin-bottom: var(--space-xs);
}

.study-card__title {
  font-size: 1.125rem;
  font-weight: 900;
  line-height: 1.2;
  color: white;
  margin-bottom: 8px;
}

.study-card__summary {
  font-size: 0.8125rem;
  line-height: 1.65;
  color: var(--color-purple-wash);
}
</style>
