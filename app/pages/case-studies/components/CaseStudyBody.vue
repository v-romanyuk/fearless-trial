<script lang="ts" setup>
import { sliceComponents } from '~/slices'

defineProps<{
  slices: TCaseStudySlice[]
}>()
</script>

<template>
  <div class="case-study-body">
    <SliceZone
      :slices="slices"
      :components="sliceComponents"
    />
  </div>
</template>
