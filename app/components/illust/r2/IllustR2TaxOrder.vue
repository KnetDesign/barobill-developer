<script setup lang="ts">
/** 1-1 02 카드1 · 주문·거래 내역으로 바로 발행 — REF-138: 주문 목록 창 위로 세금계산서 양식이 떠오르고 완료 체크. */
withDefaults(defineProps<{ title?: string }>(), { title: '주문 내역' })
const rows = [62, 50, 72, 44, 58]
</script>

<template>
  <IllustR2Stage :label="`${title} 한 줄에서 세금계산서가 바로 만들어져 발행이 끝난 모습`">
    <IllustR2Window :title="title" icon="i-tabler-list-details" plate class="absolute top-[14%] left-[12%] w-[54%]">
      <ul class="px-[1em] py-[0.5em]">
        <li v-for="(w, i) in rows" :key="i" class="flex items-center gap-[0.7em] border-b border-[#f1f3f8] py-[0.55em] last:border-0">
          <span class="size-[1em] shrink-0 rounded-[0.3em]" :class="i === 2 ? 'r2-blue' : 'bg-[#e8eefb]'" />
          <IllustR2Bar :w="`${w * 0.55}%`" :tone="i === 2 ? 'blue' : 'soft'" />
          <IllustR2Bar w="22%" tone="line" class="ml-auto" />
        </li>
      </ul>
    </IllustR2Window>
    <IllustR2Invoice class="absolute top-[44%] left-[47%] w-[40%]" />
    <IllustR2Check class="absolute top-[76%] left-[82%] w-[9%]" />
  </IllustR2Stage>
</template>
