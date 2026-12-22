<script setup lang="ts">
/** 1-1 02 카드1 · 주문·거래 내역으로 바로 발행 — REF-138(매출 목록 → 서식 카드 · 체크) + REF-133(주문 한 행이 떠오름). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="주문·거래 목록의 한 건이 그대로 전자세금계산서로 발행된 모습">
    <IllustR10Ambient glow="50% 60%" grid="dots" />
    <!-- 뒤: 주문 목록 창 -->
    <div class="r10-rim absolute top-[7%] left-[8%] w-[60%] rounded-[1.1em] p-[0.3em]">
      <div class="r10-in rounded-[0.85em] px-[0.9em] pt-[0.8em] pb-[1em]">
        <div class="flex items-center gap-[0.5em]">
          <span class="r10-blue grid size-[1.5em] place-items-center rounded-[0.45em] text-white"><UIcon name="i-tabler-list-details" class="size-[0.9em]" /></span>
          <span class="text-[0.75em] font-bold text-[#1c2230]">주문 목록</span>
          <i class="r10-sk ml-auto h-[0.9em] w-[3.2em] bg-[#eef1f6]" />
        </div>
        <div class="mt-[0.75em] space-y-[0.55em]">
          <div v-for="i in 5" :key="i" class="flex items-center gap-[0.55em]" :class="i === 3 ? 'invisible' : ''">
            <i class="size-[0.75em] rounded-[0.2em] bg-[#eef1f6] ring-1 ring-[#e2e6ee]" />
            <i class="r10-sk h-[0.42em]" :style="{ width: ['48%', '40%', '52%', '36%', '44%'][i - 1] }" />
            <i class="r10-sk ml-auto h-[0.42em] w-[18%] bg-[#edf0f5]" />
          </div>
        </div>
      </div>
    </div>
    <!-- 떠오른 행: 주문 한 건 -->
    <div class="r10-card absolute top-[40%] left-[4%] flex w-[56%] items-center gap-[0.55em] rounded-[0.75em] px-[0.75em] py-[0.55em] ring-[0.12em] ring-[#c9d8ff]">
      <span class="grid size-[0.85em] place-items-center rounded-[0.22em] bg-[#2962ff] text-white"><UIcon name="i-tabler-check" class="size-[0.7em]" /></span>
      <span class="font-mono text-[0.6875em] font-semibold text-[#1c2230]">ORD-24120</span>
      <span class="ml-auto text-[0.6875em] font-bold tabular-nums text-[#1c2230]">615,000</span>
    </div>
    <!-- 연결선 -->
    <svg viewBox="0 0 341 213" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <path d="M196 98 C 214 98, 214 128, 196 128" stroke="none" />
      <path d="M192 96 H 206 Q 214 96 214 104 V 118" stroke="#9cb6ff" stroke-width="1.2" stroke-dasharray="2.5 2.5" />
      <circle cx="214" cy="118" r="2.2" fill="#2962ff" />
    </svg>
    <!-- 앞: 세금계산서 서식(공급자 빨강 · 공급받는자 파랑 칸) -->
    <div class="r10-rim absolute top-[50%] right-[5%] w-[46%] rounded-[1em] p-[0.28em]">
      <div class="r10-in rounded-[0.78em] p-[0.7em]">
        <i class="block h-[0.48em] w-[46%] rounded-full bg-[linear-gradient(90deg,#2962ff,#5b9bff)]" />
        <div class="mt-[0.55em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.4em] bg-[#fff1f2] p-[0.45em] ring-1 ring-[#fecdd3]"><i class="block h-[0.3em] w-[55%] rounded-full bg-[#fb7185]/70" /><i class="mt-[0.3em] block h-[0.3em] w-[80%] rounded-full bg-[#fecdd3]" /></div>
          <div class="rounded-[0.4em] bg-[#eef3ff] p-[0.45em] ring-1 ring-[#c9d8ff]"><i class="block h-[0.3em] w-[55%] rounded-full bg-[#2962ff]/60" /><i class="mt-[0.3em] block h-[0.3em] w-[80%] rounded-full bg-[#c9d8ff]" /></div>
        </div>
        <div class="mt-[0.45em] grid grid-cols-3 gap-[0.3em] border-t border-[#eef0f4] pt-[0.45em]"><i v-for="k in 3" :key="k" class="r10-sk h-[0.3em] bg-[#e8ebf1]" /></div>
      </div>
      <span class="r10-ok absolute -right-[0.5em] -bottom-[0.5em] grid size-[1.9em] place-items-center rounded-full text-white"><UIcon name="i-tabler-check" class="size-[1.1em]" /></span>
    </div>
  </IllustStage>
</template>

<style src="./r10.css"></style>
