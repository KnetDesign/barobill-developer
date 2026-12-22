<script setup lang="ts">
/** 1-1 02 카드2 · 여러 거래처 세금계산서 일괄 발행 — REF-139(월말 정산 → 서식 묶음 → 일괄 발행) + REF-134(거래처 3곳 선택). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="월말 정산에서 여러 거래처의 세금계산서를 한 번에 일괄 발행하는 모습">
    <IllustR10Ambient glow="50% 55%" grid="lines" />
    <!-- 위: 월말 정산 칩 -->
    <div class="r10-card absolute top-[5%] left-1/2 flex -translate-x-1/2 items-center gap-[0.5em] rounded-full py-[0.4em] pr-[1em] pl-[0.4em]">
      <span class="r10-blue grid size-[1.6em] place-items-center rounded-full text-white"><UIcon name="i-tabler-calendar-month" class="size-[0.95em]" /></span>
      <span class="text-[0.75em] font-bold whitespace-nowrap text-[#1c2230]">월말 정산</span>
    </div>
    <!-- 가운데: 서식 묶음(뒤 2장 + 앞 1장) -->
    <div class="r10-in absolute top-[26%] left-[29%] h-[40%] w-[42%] rounded-[0.8em] opacity-80" />
    <div class="r10-in absolute top-[29.5%] left-[27%] h-[40%] w-[46%] rounded-[0.8em]" />
    <div class="r10-rim absolute top-[33%] left-[25%] w-[50%] rounded-[1em] p-[0.28em]">
      <div class="r10-in rounded-[0.78em] p-[0.7em]">
        <i class="block h-[0.48em] w-[40%] rounded-full bg-[linear-gradient(90deg,#2962ff,#5b9bff)]" />
        <div class="mt-[0.55em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.4em] bg-[#fff1f2] p-[0.45em] ring-1 ring-[#fecdd3]"><i class="block h-[0.3em] w-[55%] rounded-full bg-[#fb7185]/70" /><i class="mt-[0.3em] block h-[0.3em] w-[80%] rounded-full bg-[#fecdd3]" /></div>
          <div class="rounded-[0.4em] bg-[#eef3ff] p-[0.45em] ring-1 ring-[#c9d8ff]"><i class="block h-[0.3em] w-[55%] rounded-full bg-[#2962ff]/60" /><i class="mt-[0.3em] block h-[0.3em] w-[80%] rounded-full bg-[#c9d8ff]" /></div>
        </div>
        <div class="mt-[0.45em] grid grid-cols-3 gap-[0.3em] border-t border-[#eef0f4] pt-[0.45em]"><i v-for="k in 3" :key="k" class="r10-sk h-[0.3em] bg-[#e8ebf1]" /></div>
      </div>
      <!-- 묶음 수 -->
      <span class="absolute -top-[0.7em] -right-[0.7em] grid h-[1.7em] min-w-[1.7em] place-items-center rounded-full bg-[#1c2230] px-[0.45em] text-[0.6875em] font-bold text-white shadow-[0_0_0_0.18em_#fff,0_6px_10px_-4px_rgb(20_24_40/.5)]">3건</span>
    </div>
    <!-- 왼쪽: 선택된 거래처 3곳 -->
    <div class="absolute top-[30%] left-[2%] w-[20%] space-y-[0.4em]">
      <div v-for="(c, i) in ['#f59e0b', '#10b981', '#8b5cf6']" :key="i" class="r10-card flex items-center gap-[0.35em] rounded-full p-[0.25em] pr-[0.5em]">
        <span class="grid size-[1.2em] place-items-center rounded-full text-[0.55em] font-bold text-white" :style="{ background: c }">{{ 'ABC'[i] }}</span>
        <i class="r10-sk h-[0.32em] flex-1" />
        <UIcon name="i-tabler-circle-check-filled" class="size-[0.85em] text-[#10b981]" />
      </div>
    </div>
    <!-- 아래: 일괄 발행 -->
    <div class="r10-blue absolute bottom-[6%] left-1/2 flex -translate-x-1/2 items-center gap-[0.5em] rounded-full px-[1.3em] py-[0.55em] text-white">
      <UIcon name="i-tabler-send" class="size-[1em]" /><span class="text-[0.75em] font-bold whitespace-nowrap">일괄 발행</span>
    </div>
  </IllustStage>
</template>

<style src="./r10.css"></style>
