<script setup lang="ts">
/**
 * 기관 인장(연하게 뒤에 깔림) — 국세청 공식 엠블럼 파일 승인 전 대체 도형. 승인 파일이 오면 이 컴포넌트만 바꾼다.
 */
withDefaults(defineProps<{ label?: string }>(), { label: '국세청' })
</script>

<template>
  <div class="grid aspect-square place-items-center rounded-full border-[0.25em] border-accent-line/60 p-[8%] opacity-70">
    <div class="grid size-full place-items-center rounded-full border-[0.125em] border-dashed border-accent-line/70">
      <div class="text-center">
        <UIcon name="i-tabler-building-bank" class="mx-auto size-[2.2em] text-accent-line" />
        <p class="mt-[0.2em] text-[0.875em] font-bold text-accent-line">{{ label }}</p>
      </div>
    </div>
  </div>
</template>
