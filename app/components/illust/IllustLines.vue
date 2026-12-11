<script setup lang="ts">
/** 글줄 자리(스켈레톤). widths는 % 숫자 배열. accent면 Primary 옅은 색 */
withDefaults(defineProps<{ widths?: number[], accent?: boolean, gap?: string }>(), { widths: () => [100, 80, 60], gap: '0.4em' })
</script>

<template>
  <div class="flex flex-col" :style="{ gap }">
    <i v-for="(w, i) in widths" :key="i" class="block h-[0.375em] rounded-full" :class="accent ? 'bg-accent-line' : 'bg-accented'" :style="{ width: `${w}%` }" />
  </div>
</template>
