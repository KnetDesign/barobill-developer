<script setup lang="ts">
/** 카드4 · 우리 서비스에 세금계산서 발행 기능 추가 — 설계서 REF-136(회원사 A~D → SaaS·ERP 창 + BAROBILL API 카드) 구성.
    한 문장: "우리 서비스 안에서 회원사들이 바로 발행한다." 주인공: 서비스에 붙은 BAROBILL API 카드. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 200, units: 20 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="회원사 A부터 D가 우리 SaaS·ERP 화면 안에서 바로빌 API로 세금계산서를 발행하는 구조">
    <div class="absolute inset-y-0 right-0 left-[40%]">
      <IllustR12App :side="false" title="SaaS · ERP" sub="우리 서비스 · 회원사 관리">
        <div class="mt-[0.5em] grid grid-cols-2 gap-[0.35em]">
          <div v-for="k in 4" :key="k" class="rounded-[0.45em] border border-[#eef0f4] p-[0.4em]"><i class="block h-[0.3em] w-[60%] rounded-full bg-[#e6e9ef]" /><i class="mt-[0.3em] block h-[0.3em] w-[85%] rounded-full bg-[#f0f2f5]" /></div>
        </div>
      </IllustR12App>
    </div>
    <!-- 회원사 A~D → 서비스 -->
    <svg viewBox="0 0 264 200" class="absolute inset-0 size-full" aria-hidden="true">
      <path class="r11-line" d="M92 62 H 98 V 138 H 92 M98 100 H 106" stroke-dasharray="2 2" />
      <circle cx="106" cy="100" r="1.8" fill="#fff" stroke="#2962ff" stroke-width="1" />
    </svg>
    <div class="absolute top-1/2 left-[2%] w-[33%] -translate-y-1/2 space-y-[0.5em]">
      <div v-for="c in ['A', 'B', 'C', 'D']" :key="c" class="r11-float flex items-center gap-[0.35em] rounded-full py-[0.25em] pr-[0.4em] pl-[0.25em]">
        <span class="grid size-[1.35em] place-items-center rounded-full bg-[#f1f3f7] text-[0.5625em] font-bold text-[#3a4152]">{{ c }}</span>
        <span class="text-[0.5625em] font-semibold text-[#3a4152]">회원사 {{ c }}</span>
        <UIcon name="i-tabler-circle-check-filled" class="ml-auto size-[0.9em] text-[#2962ff]" />
      </div>
    </div>
    <!-- 주인공: BAROBILL API 카드 (강조색은 이 아이콘 한 곳) -->
    <div class="r11-float absolute right-[3%] bottom-[16%] flex w-[58%] items-center gap-[0.55em] rounded-[0.95em] px-[0.7em] py-[0.65em]">
      <span class="r11-accent relative grid size-[2em] shrink-0 place-items-center rounded-[0.6em] text-white"><UIcon name="i-tabler-plug-connected" class="size-[1.15em]" /></span>
      <div class="min-w-0">
        <p class="flex items-center gap-[0.3em] text-[0.625em] font-extrabold tracking-[0.01em] text-[#1b2130]">BAROBILL API<i class="size-[0.45em] rounded-full bg-[#2962ff]" /></p>
        <p class="mt-[0.1em] flex items-center gap-[0.25em] font-mono text-[0.4375em] text-[#8f98a8]"><UIcon name="i-tabler-key" class="size-[1.1em]" />••••••••3f2a</p>
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
