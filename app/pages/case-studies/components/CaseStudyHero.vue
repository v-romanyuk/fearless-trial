<script lang="ts" setup>
import type { ImageField, KeyTextField, RichTextField, GroupField } from '@prismicio/client'

defineProps<{
  title: RichTextField
  summary: RichTextField
  image: ImageField
  market: KeyTextField
  statValue: KeyTextField
  statLabel: KeyTextField
  serviceLines: GroupField<{ service_line: KeyTextField }>
  solutions: GroupField<{ solution: KeyTextField }>
}>()

function formatTag (slug: KeyTextField): string {
  return (slug ?? '')
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
</script>

<template>
  <section class="hero" aria-label="Case study overview">
    <PrismicImage
      :field="image"
      class="hero__bg"
      loading="eager"
      :widths="[640, 1024, 1600, 1920]"
    />

    <div class="hero__overlay" aria-hidden="true" />

    <div class="hero__content container">
      <AppBadge v-if="market" dot color="orange" class="hero__badge blur-sm">
        {{ market }}
      </AppBadge>

      <div class="hero__title text-heading-display">
        <PrismicRichText :field="title" />
      </div>

      <div class="hero__summary">
        <PrismicRichText :field="summary" />
      </div>
    </div>

    <div v-if="statValue" class="hero__bottom blur-md">
      <div class="container hero__bottom-inner">
        <div class="hero__stat">
          <span class="hero__stat-value text-stats">{{ statValue }}</span>
          <span class="hero__stat-label">{{ statLabel }}</span>
        </div>

        <div
          v-if="serviceLines?.length || solutions?.length"
          class="hero__bottom-tags"
          aria-label="Categories"
        >
          <AppBadge
            v-for="(item, i) in serviceLines"
            :key="i"
          >
            {{ formatTag(item.service_line) }}
          </AppBadge>

          <AppBadge
            v-for="(item, i) in solutions"
            :key="i"
            color="teal"
          >
            {{ formatTag(item.solution) }}
          </AppBadge>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 85svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
}

.hero__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to top,
      var(--color-purple-deep) 0%,
      var(--color-purple-deep) 30%,
      color-mix(in srgb, var(--color-purple-deep) 92%, transparent) 50%,
      color-mix(in srgb, var(--color-purple-deep) 60%, transparent) 65%,
      color-mix(in srgb, var(--color-purple-deep) 25%, transparent) 80%,
      transparent 100%
    );
}

.hero__content {
  position: relative;
  z-index: 1;
  width: fit-content;
  margin-inline: auto;
  text-align: left;
  padding-bottom: var(--space-xl);
}

.hero__badge {
  margin-bottom: var(--space-md);
}

.hero__title :deep(h1) {
  margin-bottom: var(--space-md);
}

.hero__summary :deep(p) {
  font-size: 1.125rem;
  font-weight: 400;
  line-height: 1.7;
  color: var(--color-purple-wash);
}

.hero__bottom {
  position: relative;
  z-index: 1;
  border-top: 1px solid color-mix(in srgb, var(--color-white) 7%, transparent);
  background: color-mix(in srgb, var(--color-purple-deep) 50%, transparent);
}

.hero__bottom-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-md);
  padding-top: var(--space-lg);
  padding-bottom: var(--space-lg);
}

.hero__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
}

.hero__stat-value {
  color: var(--color-orange);
}

.hero__stat-label {
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.65;
  color: var(--color-purple-wash);
}

.hero__bottom-tags {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

@media (max-width: 768px) {

  .hero__bottom-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-sm);
  }

  .hero__stat {
    flex-direction: column;
    gap: var(--space-xs);
  }
}
</style>
