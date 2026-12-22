<script setup lang="ts">
/** 카드4 · 우리 서비스에 발행 기능 추가 — 스타일: r12 그대로. 구성: 설계서 REF-141(SaaS 화면 빈 칸에 </> NEW 블록 · BAROBILL API 연결). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 200, units: 20 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="우리 SaaS 화면의 빈 칸에 바로빌 API로 세금계산서 발행 블록이 들어간 모습">
    <IllustR12App system="SaaS" :menu="['홈', '매출', '거래처', '설정']" title="우리 서비스" sub="SaaS · ERP">
      <div class="mt-[0.5em] grid grid-cols-2 gap-[0.4em]">
        <div v-for="i in 4" :key="i" class="relative h-[2.6em] rounded-[0.5em]" :class="i === 2 ? 'border border-dashed border-[#b9c9f0]' : 'border border-[#eef0f4] bg-[#fafbfc]'">
          <template v-if="i !== 2"><i class="absolute top-[0.45em] left-[0.45em] h-[0.28em] w-[50%] rounded-full bg-[#e6e9ef]" /><i class="absolute top-[1em] left-[0.45em] h-[0.28em] w-[70%] rounded-full bg-[#f0f2f5]" /></template>
          <div v-else class="r11-accent absolute -inset-[0.2em] z-10 flex flex-col items-center justify-center gap-[0.1em] rounded-[0.55em] text-white">
            <UIcon name="i-tabler-code" class="size-[0.95em]" /><span class="text-[0.375em] font-semibold">세금계산서 발행</span>
            <span class="absolute -top-[0.4em] -right-[0.4em] rounded-full bg-white px-[0.4em] py-[0.05em] text-[0.3125em] font-extrabold text-[#2962ff] shadow-[0_0_0_1px_rgb(41_98_255/.25),0_2px_4px_rgb(15_23_42/.12)]">NEW</span>
          </div>
        </div>
      </div>
    </IllustR12App>
    <!-- 팝업: BAROBILL API (r12 그대로) -->
    <div class="r11-float absolute right-[3%] bottom-[9%] flex w-[56%] items-center gap-[0.55em] rounded-[0.95em] px-[0.7em] py-[0.65em]">
      <span class="grid size-[2em] shrink-0 place-items-center rounded-[0.6em] bg-[#f1f3f7] text-[#2962ff]"><UIcon name="i-tabler-plug-connected" class="size-[1.15em]" /></span>
      <div class="min-w-0">
        <p class="flex items-center gap-[0.3em] text-[0.625em] font-extrabold tracking-[0.01em] text-[#1b2130]">BAROBILL API<i class="size-[0.45em] rounded-full bg-[#2962ff]" /></p>
        <p class="mt-[0.1em] flex items-center gap-[0.25em] font-mono text-[0.4375em] text-[#8f98a8]"><UIcon name="i-tabler-key" class="size-[1.1em]" />••••••••3f2a</p>
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
