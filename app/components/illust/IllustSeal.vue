<script setup lang="ts">
/** 기관 인장 — 국세청 공식 엠블럼 파일 승인 전 대체 도형(가는 이중 원 + 아이콘 + 이름). 승인 파일이 오면 이 컴포넌트만 바꾼다. */
withDefaults(defineProps<{ label?: string, faint?: boolean }>(), { label: '국세청' })
</script>

<template>
  <div class="grid aspect-square place-items-center rounded-full p-[6%] ring-1 ring-accent-line" :class="faint && 'opacity-50'">
    <div class="grid size-full place-items-center rounded-full bg-accent-soft/60 ring-1 ring-accent-line/60">
      <div class="text-center text-accent">
        <UIcon name="i-tabler-building-bank" class="mx-auto size-[1.75em]" />
        <p class="mt-[0.25em] text-[0.75em] font-bold">{{ label }}</p>
      </div>
    </div>
  </div>
</template>
