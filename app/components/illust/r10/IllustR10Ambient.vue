<script setup lang="ts">
/** 은은한 바탕 요소(사용자 2026-12-22: '백그라운드가 은은하게') — 판 없이 투명 위에 옅은 빛 번짐 + 가장자리로 사라지는 점 격자/안내선. 레퍼런스 1·2·3의 공기감. */
withDefaults(defineProps<{ glow?: string, grid?: 'dots' | 'lines' | 'none' }>(), { glow: '50% 55%', grid: 'dots' })
</script>

<template>
  <div class="pointer-events-none absolute inset-0" aria-hidden="true">
    <div class="absolute inset-0" :style="{ background: `radial-gradient(48% 52% at ${glow}, rgb(91 140 255 / .16), rgb(160 140 255 / .06) 55%, transparent 75%)` }" />
    <div v-if="grid === 'dots'" class="absolute inset-0 [mask-image:radial-gradient(60%_62%_at_50%_50%,#000_20%,transparent_80%)]" style="background: radial-gradient(circle at 1px 1px, rgb(60 80 130 / .16) 1px, transparent 1.3px) 0 0 / 1.1em 1.1em" />
    <svg v-else-if="grid === 'lines'" viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full [mask-image:radial-gradient(62%_64%_at_50%_50%,#000_25%,transparent_85%)]" fill="none">
      <g stroke="rgb(60 80 130 / .14)" stroke-width="1" vector-effect="non-scaling-stroke">
        <path d="M0 34 H100" vector-effect="non-scaling-stroke" /><path d="M0 66 H100" vector-effect="non-scaling-stroke" />
        <path d="M22 0 V100" stroke-dasharray="2 3" vector-effect="non-scaling-stroke" /><path d="M78 0 V100" stroke-dasharray="2 3" vector-effect="non-scaling-stroke" />
      </g>
    </svg>
  </div>
</template>
