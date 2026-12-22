<script setup lang="ts">
/** 카드4 · 우리 서비스에 세금계산서 발행 기능 추가 — 구성: 설계서 REF-141(SaaS 화면 빈 칸에 </> NEW 블록 · BAROBILL API 연결). 스타일: r12. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 200, units: 20 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="우리 SaaS 화면의 빈 칸에 바로빌 API로 세금계산서 발행 블록이 들어간 모습">
    <IllustR11Guides :x="[50]" :y="[50]" />
    <div class="r11-plate absolute top-[8%] bottom-[10%] left-[4%] w-[70%] rounded-[1.1em] p-[0.3em]">
      <div class="r11-in flex h-full gap-[0.6em] rounded-[0.85em] p-[0.7em]">
        <div class="w-[24%] space-y-[0.4em]">
          <div class="flex items-center gap-[0.3em]"><span class="size-[0.8em] rounded-[0.25em] bg-[#3a4152]" /><span class="text-[0.5em] font-bold text-[#1b2130]">SaaS</span></div>
          <p v-for="m in ['홈', '매출', '거래처', '설정']" :key="m" class="text-[0.4375em] text-[#a3abb9]">{{ m }}</p>
        </div>
        <div class="grid flex-1 grid-cols-2 grid-rows-2 gap-[0.4em]">
          <div v-for="i in 4" :key="i" class="relative rounded-[0.5em]" :class="i === 2 ? 'border border-dashed border-[#b9c9f0]' : 'border border-[#eef0f4] bg-[#fafbfc]'">
            <template v-if="i !== 2"><i class="absolute top-[0.45em] left-[0.45em] size-[0.6em] rounded-[0.18em] bg-[#eceff4]" /><i class="absolute bottom-[0.45em] left-[0.45em] h-[0.25em] w-[50%] rounded-full bg-[#eceff4]" /></template>
            <div v-else class="absolute -inset-[0.25em] z-10">
              <div class="r11-glow absolute -inset-[30%] top-[20%]" />
              <div class="r11-accent relative flex size-full flex-col items-center justify-center gap-[0.15em] rounded-[0.6em] text-white">
                <UIcon name="i-tabler-code" class="size-[1.1em]" /><span class="text-[0.4375em] font-semibold">세금계산서 발행</span>
              </div>
              <span class="absolute -top-[0.45em] -right-[0.45em] rounded-full bg-white px-[0.4em] py-[0.05em] text-[0.375em] font-extrabold text-[#2962ff] shadow-[0_0_0_1px_rgb(41_98_255/.25),0_2px_4px_rgb(15_23_42/.12)]">NEW</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <svg viewBox="0 0 264 200" class="absolute inset-0 size-full" aria-hidden="true">
      <path class="r11-line" d="M186 60 H 196 Q 204 60 204 68 V 92" />
      <circle cx="186" cy="60" r="1.8" fill="#fff" stroke="#2962ff" stroke-width="1" />
    </svg>
    <div class="r11-float absolute top-[46%] right-[3%] rounded-[0.75em] px-[0.65em] py-[0.45em] text-center">
      <p class="text-[0.5em] font-extrabold tracking-[0.02em] text-[#1b2130]">BAROBILL</p>
      <p class="text-[0.375em] font-semibold text-[#2962ff]">API</p>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
