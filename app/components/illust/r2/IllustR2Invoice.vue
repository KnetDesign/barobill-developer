<script setup lang="ts">
/**
 * 세금계산서 아이콘형 양식 — 위 파란 띠, 공급자(빨강) · 공급받는자(파랑) 칸, 아래 품목 격자.
 * 실제 세금계산서 양식의 색 구분을 단순화해 '세금계산서'로 바로 읽히게 한다(REF-138~140 공통 모티프).
 */
withDefaults(defineProps<{ shadow?: boolean, active?: 'none' | 'buyer' }>(), { shadow: true, active: 'none' })
</script>

<template>
  <div class="rounded-[0.9em] bg-white p-[0.85em]" :class="shadow ? 'r2-shadow' : 'ring-1 ring-[#e6ebf5]'">
    <IllustR2Bar w="64%" tone="primary" h="0.48em" />
    <div class="mt-[0.7em] grid grid-cols-2 gap-[0.45em]">
      <div class="rounded-[0.45em] bg-[#fdecef] p-[0.55em] ring-1 ring-[#f9cfd6]">
        <IllustR2Bar w="42%" tone="red" h="0.34em" />
        <IllustR2Bar w="78%" tone="red" h="0.3em" class="mt-[0.35em] opacity-60" />
      </div>
      <div class="rounded-[0.45em] bg-[#eaf1fe] p-[0.55em] ring-1 ring-[#cddcfb]" :class="active === 'buyer' ? 'ring-2 ring-primary' : ''">
        <IllustR2Bar w="50%" tone="blue" h="0.34em" />
        <IllustR2Bar w="82%" tone="soft" h="0.3em" class="mt-[0.35em]" />
        <slot name="buyer" />
      </div>
    </div>
    <div class="mt-[0.45em] grid grid-cols-3 divide-x divide-[#edf0f6] rounded-[0.45em] ring-1 ring-[#edf0f6]">
      <div v-for="n in 3" :key="n" class="space-y-[0.3em] p-[0.5em]"><IllustR2Bar w="55%" tone="gray" h="0.3em" /><IllustR2Bar w="80%" tone="line" h="0.3em" /></div>
    </div>
    <slot />
  </div>
</template>
