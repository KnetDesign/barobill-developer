<script setup lang="ts">
/** 카드3 · 공급받는자가 작성하는 역발행 — 스타일: ref3. 구성: 설계서 REF-135(역발행 단계 타임라인 + 작성 서식) + REF-140(공급받는자 작성 → 역발행 요청 → 공급자 승인). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
const steps = [{ label: '공급받는자 작성', done: true }, { label: '역발행 요청', cur: true }, { label: '공급자 승인' }]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="공급받는자가 세금계산서를 작성해 역발행을 요청하고 공급자 승인을 기다리는 단계">
      <div class="r3-dots absolute inset-0" />
      <!-- 작성한 서식 -->
      <div class="r3-chip absolute top-[10%] left-[6%] w-[42%] rounded-[0.8em] bg-white px-[0.85em] py-[0.6em]">
        <p class="text-[0.6875em] font-semibold text-[#8a95aa]">공급받는자 작성</p>
        <p class="mt-[0.15em] text-[0.875em] font-semibold text-[#3a4252]">새봄유통</p>
        <p class="mt-[0.1em] text-[0.75em] tabular-nums text-[#5b6578]">공급가액 860,000</p>
      </div>
      <!-- 공급자 승인 자리 -->
      <div class="r3-hatch absolute top-[12%] right-[6%] h-[30%] w-[36%] rounded-[0.8em]"><span class="absolute right-[0.6em] bottom-[0.45em] rounded-[0.35em] bg-white/90 px-[0.55em] py-[0.15em] text-[0.6875em] font-semibold text-[#5b6578]">공급자 승인 대기</span></div>
      <!-- 주인공: 역발행 요청 -->
      <span class="r3-tag absolute top-[42%] left-[30%] inline-flex items-center gap-[0.6em] rounded-[0.8em] px-[1.2em] py-[0.75em] text-white">
        <UIcon name="i-tabler-arrow-back-up" class="size-[1.35em]" />
        <span class="text-[1.0625em] font-semibold whitespace-nowrap">역발행 요청</span>
      </span>
      <!-- 단계 -->
      <div class="r3-chip absolute bottom-[8%] left-1/2 flex -translate-x-1/2 items-center gap-[0.4em] rounded-full bg-white p-[0.35em]">
        <template v-for="(st, i) in steps" :key="i">
          <span class="inline-flex items-center gap-[0.35em] rounded-full px-[0.7em] py-[0.38em] text-[0.75em] font-semibold whitespace-nowrap" :class="st.cur ? 'bg-primary text-white' : st.done ? 'bg-[#e8efff] text-primary' : 'bg-[#f1f3f7] text-[#8a95aa]'">
            <UIcon :name="st.done ? 'i-tabler-check' : st.cur ? 'i-tabler-clock' : 'i-tabler-circle-dashed'" class="size-[1.05em]" />{{ st.label }}
          </span>
          <UIcon v-if="i < steps.length - 1" name="i-tabler-chevron-right" class="size-[0.9em] text-[#b6bfcf]" />
        </template>
      </div>
    </IllustStage>
  </div>
</template>

<style src="./r15.css"></style>
