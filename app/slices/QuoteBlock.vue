<script lang="ts" setup>
const { slice } = defineProps<{
  slice: TQuoteBlockSlice
}>()

const hasAttribution = computed(() => slice.primary.attribution_name ?? slice.primary.attribution_title
)
</script>

<template>
  <section class="section quote-section" aria-label="Quote">
    <div class="container">
      <blockquote class="quote-block">
        <span class="quote-block__mark" aria-hidden="true">&ldquo;</span>
        <div class="quote-block__text">
          <PrismicRichText :field="slice.primary.quote" />
        </div>
        <footer v-if="hasAttribution" class="quote-block__attribution">
          <span class="quote-block__dash" aria-hidden="true">&mdash;</span>
          <cite>
            <span v-if="slice.primary.attribution_name" class="quote-block__name">
              {{ slice.primary.attribution_name }}
            </span>
            <span v-if="slice.primary.attribution_title" class="quote-block__title">
              {{ slice.primary.attribution_title }}
            </span>
          </cite>
        </footer>
      </blockquote>
    </div>
  </section>
</template>

<style scoped>
.quote-section {
  padding-top: 0;
  background: var(--color-off-white);
}

.quote-block {
  position: relative;
  max-width: 768px;
  margin: 0 auto;
  text-align: center;
  padding-top: 3rem;
}

.quote-block__mark {
  position: absolute;
  top: 0;
  left: 0;
  font-family: 'Montserrat Alternates', 'Montserrat', sans-serif;
  font-size: 8rem;
  font-weight: 900;
  line-height: 0.8;
  color: var(--color-purple);
  opacity: 0.12;
  user-select: none;
}

.quote-block__text :deep(p) {
  font-family: 'Montserrat Alternates', 'Montserrat', sans-serif;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 700;
  line-height: 1.4;
  color: var(--color-purple-deep);
}

.quote-block__attribution {
  margin-top: var(--space-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.quote-block__dash {
  color: var(--color-orange);
  font-weight: 700;
}

.quote-block__attribution cite {
  font-style: normal;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.quote-block__name {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-purple-deep);
}

.quote-block__title {
  font-size: 0.8125rem;
  font-weight: 400;
  color: var(--color-purple-dark);
}
</style>
