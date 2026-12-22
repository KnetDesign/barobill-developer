<script setup lang="ts">
/** 카드2 · 여러 거래처 세금계산서 일괄 발행 — 스타일: ref3. 구성: 설계서 REF-134(11월 정산 · 거래처 3곳 선택 · '3건 일괄 발행') + REF-139(월말 정산 → 서식 묶음 → 일괄 발행). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
const list = [['가나상사', '3,240,000', true], ['다온물산', '2,960,000', true], ['새봄유통', '1,220,000', true], ['한결테크', '890,000', false]] as const
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="월말 정산에서 거래처 세 곳을 골라 세금계산서를 한 번에 일괄 발행하는 모습">
      <div class="r3-dots absolute inset-0" />
      <!-- 월말 정산 이름표 -->
      <span class="r3-tip absolute top-[7%] left-[6%] inline-flex items-center gap-[0.45em] rounded-[0.4em] px-[0.75em] py-[0.32em] text-[0.75em] font-semibold text-white"><i class="block size-[0.45em] rounded-full bg-white" />11월 월말 정산 · 3곳 선택</span>
      <!-- 거래처 목록 -->
      <div class="absolute top-[23%] left-[6%] flex w-[56%] flex-col gap-[0.5em]">
        <div v-for="l in list" :key="l[0]" class="r3-chip flex items-center gap-[0.6em] rounded-[0.75em] bg-white px-[0.85em] py-[0.5em]" :class="l[2] ? '' : 'opacity-60'">
          <span class="grid size-[1.15em] place-items-center rounded-[0.3em]" :class="l[2] ? 'bg-primary text-white' : 'ring-1 ring-[#c4ccda]'"><UIcon v-if="l[2]" name="i-tabler-check" class="size-[0.8em] [&_path]:stroke-[3]" /></span>
          <span class="text-[0.8125em] font-medium text-[#3a4252]">{{ l[0] }}</span>
          <span class="ml-auto text-[0.75em] tabular-nums text-[#8a95aa]">{{ l[1] }}</span>
        </div>
      </div>
      <!-- 주인공: 3건 일괄 발행 -->
      <span class="r3-tag absolute top-[44%] right-[5%] inline-flex items-center gap-[0.6em] rounded-[0.8em] px-[1.2em] py-[0.75em] text-white">
        <UIcon name="i-tabler-send" class="size-[1.35em]" />
        <span class="text-[1.0625em] font-semibold whitespace-nowrap">3건 일괄 발행</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="./r15.css"></style>
