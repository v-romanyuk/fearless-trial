<script lang="ts" setup>
const { slice } = defineProps<{
  slice: TOutcomesSlice
}>()

const hasHeading = computed(() => {
  const node = slice.primary.heading[0]
  return node && 'text' in node && node.text
})
</script>

<template>
  <section class="section outcomes" aria-label="Outcomes and impact">
    <div class="container">
      <p class="text-eyebrow">
        {{ slice.primary.eyebrow ?? 'By the Numbers' }}
      </p>

      <div v-if="hasHeading" class="outcomes__heading text-heading-section">
        <PrismicRichText :field="slice.primary.heading" />
      </div>

      <div class="outcomes__grid" role="list">
        <div
          v-for="(stat, i) in slice.items"
          :key="i"
          class="stat-card"
          role="listitem"
        >
          <span class="stat-card__value" aria-hidden="true">
            {{ stat.stat_value }}
          </span>
          <p class="stat-card__label">
            <span class="sr-only">{{ stat.stat_value }} — </span>
            {{ stat.stat_label }}
          </p>
          <div v-if="stat.stat_description?.length" class="stat-card__desc">
            <PrismicRichText :field="stat.stat_description" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.outcomes {
  background: var(--color-purple-deep);
  position: relative;
}

.outcomes::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, color-mix(in srgb, var(--color-purple) 15%, transparent) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 80%, color-mix(in srgb, var(--color-teal) 6%, transparent) 0%, transparent 50%);
  pointer-events: none;
}

.outcomes > .container {
  position: relative;
}

.outcomes__heading :deep(h1) {
  margin-bottom: var(--space-lg);
}

.outcomes__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: var(--space-md);
}

.stat-card {
  padding: var(--space-lg);
  border: 1px solid color-mix(in srgb, var(--color-white) 7%, transparent);
  background: color-mix(in srgb, var(--color-white) 3%, transparent);
}

.stat-card__value {
  display: block;
  font-size: 2rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--color-orange);
  margin-bottom: var(--space-sm);
}

.stat-card__label {
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.65;
  color: var(--color-purple-wash);
  text-transform: capitalize;
}

.stat-card__desc :deep(p) {
  font-size: 0.8125rem;
  line-height: 1.65;
  color: var(--color-purple-wash);
  margin-top: var(--space-xs);
}
</style>
