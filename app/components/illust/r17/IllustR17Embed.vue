<script setup lang="ts">
/** 카드4 · 우리 서비스에 발행 기능 추가 — 형태: REF-141(SaaS 화면 빈 칸에 </> NEW 블록 → BAROBILL API). 디자인·색: ref3만. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 200, units: 19 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="우리 SaaS 화면의 빈 칸에 바로빌 API로 세금계산서 발행 블록이 들어간 모습">
      <div class="r3-dots absolute inset-0" />
      <!-- SaaS 화면 (가장자리에서 잘림) -->
      <div class="r3-chip absolute top-[8%] -bottom-[6%] -left-[4%] flex w-[74%] gap-[0.7em] rounded-[1em] bg-white py-[0.9em] pr-[0.8em] pl-[1.4em]">
        <div class="w-[26%] space-y-[0.55em]">
          <div class="flex items-center gap-[0.35em]"><UIcon name="i-tabler-layout-dashboard" class="size-[1.05em] text-[#5b6578]" /><span class="text-[0.8125em] font-semibold text-[#3a4252]">SaaS</span></div>
          <p v-for="m in ['매출', '거래처', '설정']" :key="m" class="text-[0.75em] text-[#8a95aa]">{{ m }}</p>
        </div>
        <div class="grid flex-1 grid-cols-2 grid-rows-2 gap-[0.5em]">
          <div v-for="i in 4" :key="i" class="relative rounded-[0.7em]" :class="i === 2 ? 'r3-hatch' : 'bg-[#f1f3f7]'">
            <UIcon v-if="i !== 2" :name="['', 'i-tabler-chart-bar', '', 'i-tabler-users', 'i-tabler-settings'][i]" class="absolute top-[0.5em] left-[0.5em] size-[1em] text-[#b6bfcf]" />
            <span v-else class="r3-tag absolute -inset-[0.35em] z-10 grid place-items-center rounded-[0.75em] text-white">
              <UIcon name="i-tabler-code" class="size-[1.6em]" />
              <span class="r3-tip absolute -top-[0.55em] -right-[0.6em] rounded-[0.4em] px-[0.5em] py-[0.1em] text-[0.625em] font-semibold text-white">NEW</span>
            </span>
          </div>
        </div>
      </div>
      <!-- 연결 → BAROBILL API -->
      <svg viewBox="0 0 264 200" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M190 60 H 236 V 130" stroke="#b9cdf8" stroke-width="1.5" stroke-dasharray="3 3" />
      </svg>
      <span class="r3-chip absolute top-[66%] right-[3%] inline-flex items-center gap-[0.4em] rounded-[0.75em] bg-white px-[0.8em] py-[0.5em]">
        <UIcon name="i-tabler-plug-connected" class="size-[1.1em] text-[#5b6578]" /><span class="text-[0.8125em] font-semibold text-[#3a4252]">바로빌 API</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
