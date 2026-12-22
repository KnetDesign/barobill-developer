<script setup lang="ts">
/** 카드3 · 공급받는자가 작성하는 역발행 — 설계서 REF-135(역발행 단계 타임라인 + 세금계산서 작성(역발행) 서식) 구성.
    한 문장: "공급받는자가 작성하고, 공급자가 승인하면 발행된다." 주인공: 단계 타임라인. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
const steps = [
  { k: '2026-11-28 10:20', t: '공급받는자 세금계산서 작성', on: true },
  { k: '다음', t: '역발행 요청' },
  { k: '대기', t: '공급자 승인' },
  { k: '대기', t: '승인 완료 · 발행' },
]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="공급받는자가 세금계산서를 작성해 역발행을 요청하고 공급자 승인 후 발행되는 단계">
    <div class="absolute inset-y-0 right-0 left-[36%]">
    <IllustR12App :side="false" title="세금계산서 작성" sub="역발행 · 공급받는자 작성">
      <div>
        <div class="mt-[0.5em] grid grid-cols-2 gap-[0.35em]">
          <div class="rounded-[0.45em] border border-[#eef0f4] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#a3abb9]">공급자</p><p class="font-mono text-[0.4375em] text-[#8f98a8]">123-45-67890</p></div>
          <div class="rounded-[0.45em] border border-[#d6e2ff] bg-[#f7f9ff] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#5b7fd6]">공급받는자</p><p class="text-[0.4375em] font-semibold text-[#3a4152]">새봄유통</p></div>
        </div>
        <div class="mt-[0.35em] grid grid-cols-3 gap-[0.35em]">
          <div v-for="f in [['작성일자', '2026.11.28'], ['공급가액', '860,000'], ['세액', '86,000']]" :key="f[0]" class="rounded-[0.45em] border border-[#eef0f4] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#a3abb9]">{{ f[0] }}</p><p class="text-[0.4375em] font-semibold tabular-nums text-[#5b6473]">{{ f[1] }}</p></div>
        </div>
        <div class="mt-[0.4em] grid grid-cols-[1.4fr_0.5fr_1fr_1fr] border-b border-[#eef0f4] pb-[0.25em] text-[0.375em] text-[#b4bbc7]"><span>품목</span><span>수량</span><span class="text-right">공급가액</span><span class="text-right">세액</span></div>
        <div class="grid grid-cols-[1.4fr_0.5fr_1fr_1fr] py-[0.3em] text-[0.4375em] text-[#8f98a8]"><span>수수료</span><span>1</span><span class="text-right tabular-nums">860,000</span><span class="text-right tabular-nums">86,000</span></div>
        <div class="mt-[0.3em] flex justify-end">
          <span class="r11-accent inline-flex items-center gap-[0.3em] rounded-[0.5em] px-[0.8em] py-[0.38em] text-white"><UIcon name="i-tabler-send" class="size-[0.75em]" /><span class="text-[0.5em] font-bold">역발행 요청</span></span>
        </div>
      </div>
    </IllustR12App>
    </div>
    <!-- 주인공: 단계 타임라인 (현재 단계만 또렷, 다음 단계는 옅게) -->
    <div class="absolute top-1/2 left-[2%] w-[42%] -translate-y-1/2">
      <div class="absolute top-[1em] bottom-[1em] left-[0.55em] w-px bg-[#dfe3ea]" />
      <div v-for="(s, i) in steps" :key="i" class="relative mb-[0.4em] flex items-center gap-[0.5em]">
        <span class="relative z-10 grid size-[1.1em] shrink-0 place-items-center rounded-full" :class="s.on ? 'bg-[#2962ff] shadow-[0_0_0_0.22em_#dbe6ff]' : 'bg-white ring-1 ring-[#dfe3ea]'"><UIcon v-if="s.on" name="i-tabler-check" class="size-[0.75em] text-white" /></span>
        <div class="r11-float min-w-0 flex-1 rounded-[0.65em] px-[0.6em] py-[0.42em]" >
          <p class="text-[0.375em]" :class="s.on ? 'font-mono text-[#5b6473]' : 'text-[#b4bbc7]'">{{ s.k }}</p>
          <p class="truncate text-[0.5em]" :class="s.on ? 'font-bold text-[#1b2130]' : 'font-medium text-[#8f98a8]'">{{ s.t }}</p>
        </div>
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
