<script lang="ts" setup>
defineProps<{
  color?: 'purple' | 'teal' | 'orange'
  dot?: boolean
}>()
</script>

<template>
  <span :class="['badge', `badge--${color ?? 'purple'}`]">
    <span v-if="dot" class="badge__dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: pulse 2s ease-in-out infinite;
}

.badge--purple {
  color: var(--color-purple-wash);
  background: color-mix(in srgb, var(--color-purple) 30%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-purple) 40%, transparent);
}

.badge--teal {
  color: var(--color-teal);
  background: color-mix(in srgb, var(--color-teal) 15%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-teal) 30%, transparent);
}

.badge--orange {
  color: var(--color-orange);
  background: color-mix(in srgb, var(--color-orange) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-orange) 25%, transparent);
}
</style>
