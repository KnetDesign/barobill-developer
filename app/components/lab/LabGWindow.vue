<script setup lang="ts">
/** Graphic Kit · 창 — 확정 메인의 흰 창(신호등 3점 + 파일 탭 + 오른쪽 라벨). term=어두운 터미널 */
defineProps<{ tab?: string; label?: string; term?: boolean }>()
</script>

<template>
  <div :class="term ? 'g-term' : 'g-win'">
    <div class="g-win-bar">
      <span class="g-dot" /><span class="g-dot" /><span class="g-dot" />
      <span v-if="tab" class="g-tab" :class="term && '!bg-white/10 !text-white/70'">{{ tab }}</span>
      <span v-if="label" class="ml-auto font-mono text-[11px]" :class="term ? 'text-white/40' : 'l-ink-3'">{{ label }}</span>
      <slot name="bar" />
    </div>
    <slot />
  </div>
</template>
