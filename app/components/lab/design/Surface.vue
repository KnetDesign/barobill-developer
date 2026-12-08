<script setup lang="ts">
defineProps<{ v: string, p: Record<string, any> }>()
</script>

<template>
  <div class="sfc">
    <span v-if="v === 'glow'" class="sfc-glow" />
    <p v-if="p.showTitle && v !== 'plain'" class="bbl-title">{{ p.title }}</p>
    <p v-if="v === 'title'" class="sfc-text">{{ p.text }}</p>
  </div>
</template>
