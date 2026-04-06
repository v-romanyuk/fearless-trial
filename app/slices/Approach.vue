<script lang="ts" setup>
const { slice } = defineProps<{
  slice: TApproachSlice
}>()

const hasHeading = computed(() => {
  const node = slice.primary.heading[0]
  return node && 'text' in node && node.text
})
const hasIntro = computed(() => {
  const node = slice.primary.intro[0]
  return node && 'text' in node && node.text
})
</script>

<template>
  <section class="section approach" aria-label="Our approach">
    <div class="container">
      <p class="text-eyebrow text-eyebrow--on-light">
        {{ slice.primary.eyebrow ?? 'Our Approach' }}
      </p>

      <div v-if="hasHeading" class="approach__heading text-heading-section">
        <PrismicRichText :field="slice.primary.heading" />
      </div>

      <div v-if="hasIntro" class="approach__intro">
        <PrismicRichText :field="slice.primary.intro" />
      </div>

      <div class="approach__cards">
        <article
          v-for="(card, i) in slice.items"
          :key="i"
          class="approach-card"
        >
          <h3 v-if="card.card_title" class="approach-card__title">
            {{ card.card_title }}
          </h3>
          <div class="approach-card__body">
            <PrismicRichText :field="card.card_body" />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.approach {
  background: var(--color-off-white);
}

.approach__heading :deep(h1) {
  color: var(--color-purple-deep);
  margin-bottom: 8px;
}

.approach__intro {
  margin-bottom: var(--space-xl);
}

.approach__intro :deep(p) {
  color: var(--color-purple-dark);
}

.approach__cards {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.approach-card {
  background: var(--color-white);
  border: 1px solid color-mix(in srgb, var(--color-purple-deep) 10%, transparent);
  border-top: 3px solid var(--color-orange);
  padding: 36px 40px;
}

.approach-card__title {
  font-size: 0.625rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--color-orange);
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.approach-card__title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: color-mix(in srgb, var(--color-orange) 18%, transparent);
}

.approach-card__body :deep(p) {
  font-size: 0.875rem;
  line-height: 1.85;
  color: var(--color-purple-dark);
}

.approach-card__body :deep(strong) {
  color: var(--color-purple-deep);
  font-weight: 700;
}

.approach-card__body :deep(ul) {
  padding-left: 20px;
  margin-bottom: 14px;
}

.approach-card__body :deep(li) {
  font-size: 0.875rem;
  line-height: 1.85;
  color: var(--color-purple-dark);
  margin-bottom: 8px;
}
</style>
