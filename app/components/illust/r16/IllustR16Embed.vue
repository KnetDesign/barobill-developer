<script setup lang="ts">
/** 카드4 · 우리 서비스에 발행 기능 추가 — 형태: 설계서 REF-141(SaaS 화면 빈 칸에 </> NEW 블록 · BAROBILL API 연결). 디자인: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 200, units: 21 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="우리 SaaS 화면의 빈 칸에 바로빌 API로 세금계산서 발행 블록이 들어간 모습">
      <div class="r3-dots absolute inset-0" />
      <!-- SaaS 화면 -->
      <div class="r3-chip absolute top-[8%] bottom-[10%] left-[5%] flex w-[68%] gap-[0.6em] rounded-[1em] bg-white p-[0.75em]">
        <div class="w-[28%] space-y-[0.45em]">
          <div class="flex items-center gap-[0.35em]"><span class="size-[0.85em] rounded-[0.25em] bg-primary" /><span class="text-[0.6875em] font-semibold text-[#3a4252]">SaaS</span></div>
          <p v-for="m in ['홈', '매출', '거래처', '설정']" :key="m" class="text-[0.625em] text-[#8a95aa]">{{ m }}</p>
        </div>
        <div class="grid flex-1 grid-cols-2 grid-rows-2 gap-[0.45em]">
          <div v-for="i in 4" :key="i" class="relative rounded-[0.6em]" :class="i === 2 ? 'r3-hatch' : 'bg-[#f5f7fb]'">
            <template v-if="i !== 2"><UIcon :name="['', 'i-tabler-chart-bar', '', 'i-tabler-users', 'i-tabler-settings'][i]" class="absolute top-[0.45em] left-[0.45em] size-[0.9em] text-[#b6bfcf]" /></template>
            <span v-else class="r3-tag absolute -inset-[0.3em] z-10 grid place-items-center rounded-[0.65em] text-white">
              <UIcon name="i-tabler-code" class="size-[1.4em]" />
              <span class="r3-chip absolute -top-[0.5em] -right-[0.5em] rounded-full bg-white px-[0.45em] py-[0.05em] text-[0.5625em] font-bold text-primary">NEW</span>
            </span>
          </div>
        </div>
      </div>
      <!-- 연결 → BAROBILL API -->
      <svg viewBox="0 0 264 200" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M182 60 C 198 60, 204 76, 206 92" stroke="#b9cdf8" stroke-width="1.4" stroke-dasharray="3 3" />
      </svg>
      <span class="r3-chip absolute top-[47%] right-[3%] inline-flex flex-col items-center rounded-[0.75em] bg-white px-[0.7em] py-[0.45em]">
        <span class="text-[0.6875em] font-bold tracking-[0.02em] text-[#3a4252]">BAROBILL</span><span class="text-[0.5625em] font-semibold text-primary">API</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
