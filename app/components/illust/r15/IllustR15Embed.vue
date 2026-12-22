<script setup lang="ts">
/** 카드4 · 우리 서비스에 세금계산서 발행 기능 추가 — 스타일: ref3. 구성: 설계서 REF-141(SaaS 화면 빈 칸에 </> 블록 · BAROBILL API 연결) + REF-136(회원사 A~D). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 200, units: 21 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="우리 서비스 화면의 빈 칸에 바로빌 API로 세금계산서 발행 기능이 들어가 회원사들이 쓰는 모습">
      <div class="r3-dots absolute inset-0" />
      <!-- 우리 서비스 메뉴 칩 -->
      <div class="absolute top-[9%] left-[6%] flex gap-[0.5em]">
        <span v-for="m in [['i-tabler-layout-dashboard', '대시보드'], ['i-tabler-receipt', '매출']]" :key="m[1]" class="r3-chip inline-flex items-center gap-[0.45em] rounded-[0.7em] bg-white px-[0.8em] py-[0.5em]"><UIcon :name="m[0]" class="size-[1.05em] text-[#5b6578]" /><span class="text-[0.8125em] font-medium text-[#3a4252]">{{ m[1] }}</span></span>
      </div>
      <!-- 빈 칸 → 발행 기능 -->
      <div class="r3-hatch absolute top-[30%] left-[6%] h-[30%] w-[60%] rounded-[0.8em]" />
      <span class="r3-tag absolute top-[34%] left-[12%] inline-flex items-center gap-[0.6em] rounded-[0.8em] px-[1.1em] py-[0.7em] text-white">
        <UIcon name="i-tabler-code" class="size-[1.3em]" />
        <span class="text-[1em] font-semibold whitespace-nowrap">세금계산서 발행</span>
      </span>
      <!-- BAROBILL API -->
      <span class="r3-chip absolute top-[36%] right-[5%] inline-flex items-center gap-[0.4em] rounded-[0.7em] bg-white px-[0.7em] py-[0.45em]"><UIcon name="i-tabler-plug-connected" class="size-[1.05em] text-primary" /><span class="text-[0.75em] font-bold text-[#3a4252]">API</span></span>
      <!-- 회원사 -->
      <div class="r3-chip absolute bottom-[9%] left-[6%] flex items-center gap-[0.35em] rounded-full bg-white p-[0.4em] pr-[0.8em]">
        <span v-for="(c, i) in ['A', 'B', 'C', 'D']" :key="c" class="grid size-[2.1em] place-items-center rounded-full text-[0.8125em] font-bold text-white ring-[0.15em] ring-white" :class="['bg-[#4f6bff]', 'bg-[#6b86ff]', 'bg-[#8aa0ff]', 'bg-[#a9b8ff]'][i]">{{ c }}</span>
        <span class="ml-[0.2em] text-[0.75em] font-semibold text-[#5b6578]">회원사</span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="./r15.css"></style>
