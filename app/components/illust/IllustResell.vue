<script setup lang="ts">
/** 1-1 02 카드5 · 재판매(리셀) — 재판매 수익 막대(월별 상승, 금액·비율 숫자 없음) + 재판매 카드 */
withDefaults(defineProps<{ product?: string }>(), { product: '세금계산서' })
const bars = [{ m: '9월', h: 34 }, { m: '10월', h: 48 }, { m: '11월', h: 64 }, { m: '12월', h: 88 }]
</script>

<template>
  <IllustStage :label="`${product} API를 재판매해 수익이 늘어나는 모습`">
    <div class="absolute top-[6%] right-[6%] flex h-[70%] w-[52%] flex-col rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
      <div class="flex items-center justify-between"><p class="text-[0.75em] font-bold text-highlighted">재판매 수익</p><IllustChip label="매월 정산" tone="soft" size="sm" /></div>
      <div class="mt-[0.75em] flex flex-1 items-end gap-[10%] border-b border-default px-[6%]">
        <i v-for="(b, i) in bars" :key="b.m" class="block flex-1 rounded-t-[0.375em]" :class="i === bars.length - 1 ? 'bg-primary' : 'bg-accented'" :style="{ height: `${b.h}%` }" />
      </div>
      <div class="mt-[0.4em] flex gap-[10%] px-[6%] text-center text-[0.5625em] text-muted"><span v-for="b in bars" :key="b.m" class="flex-1">{{ b.m }}</span></div>
    </div>
    <div class="illust-float absolute bottom-[8%] left-[6%] w-[38%] rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
      <div class="flex items-center gap-[0.5em]"><span class="grid size-[1.9em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-tag" class="size-[1.1em]" /></span><span class="text-[0.875em] font-bold text-highlighted">재판매(리셀)</span></div>
      <p class="mt-[0.6em] text-[0.6875em] leading-[1.5] text-toned">우리 고객에게 {{ product }} 서비스를<br>판매하고 수익을 받아요</p>
    </div>
  </IllustStage>
</template>
