<script lang="ts" setup>
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error.status ?? 500)
const message = computed(() => statusCode.value === 404
  ? 'The case study you\'re looking for doesn\'t exist.'
  : 'Something went wrong.')

function handleClearError () {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <div class="error-page__inner">
      <p class="text-eyebrow">
        Error
      </p>
      <h1 class="error-page__code">
        {{ statusCode }}
      </h1>
      <p class="error-page__message">
        {{ message }}
      </p>
      <button
        class="error-page__action text-ui-label"
        @click="handleClearError"
      >
        Back to case studies
      </button>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100dvh;
  padding: var(--space-lg);
  text-align: center;
}

.error-page__inner {
  max-width: 480px;
}

.error-page__code {
  font-size: clamp(5rem, 15vw, 10rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.03em;
  color: white;
  margin-bottom: var(--space-sm);
}

.error-page__message {
  color: var(--color-purple-wash);
  margin-bottom: var(--space-lg);
}

.error-page__action {
  display: inline-block;
  padding: 14px 32px;
  font-family: 'Montserrat', sans-serif;
  color: white;
  background: var(--color-orange);
  border: none;
  cursor: pointer;

  transition: background 0.15s;
}

.error-page__action:hover {
  background: var(--color-orange-dark);
}
</style>
