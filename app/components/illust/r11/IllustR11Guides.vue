<script setup lang="ts">
/** 옅은 안내선(레퍼런스 2·5의 점선 격자). 판 없이 투명 위, 가장자리로 사라짐. x·y는 % 위치. */
withDefaults(defineProps<{ x?: number[], y?: number[] }>(), { x: () => [], y: () => [] })
</script>

<template>
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 size-full [mask-image:radial-gradient(58%_62%_at_50%_50%,#000_30%,transparent_88%)]" fill="none" aria-hidden="true">
    <g stroke="rgb(70 85 115 / .16)" stroke-width="1" stroke-dasharray="3 3">
      <path v-for="v in x" :key="`x${v}`" :d="`M${v} 0 V100`" vector-effect="non-scaling-stroke" />
      <path v-for="v in y" :key="`y${v}`" :d="`M0 ${v} H100`" vector-effect="non-scaling-stroke" />
    </g>
  </svg>
</template>
