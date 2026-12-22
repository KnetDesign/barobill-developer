<script setup lang="ts">
/** 1-1 Hero 시안 B · 레이어 스택형 — REF-079·078·075: 뒤 코드 창, 가운데 세금계산서, 앞 처리 현황. 세 층이 비켜 겹쳐 깊이를 만든다. 투명 바탕. 코드는 한글 의사코드. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
type Tok = [string, string]
const lines: Tok[][] = [
  [['발행', 'text-sky-300 font-semibold'], ['(전자세금계산서, {', 'text-slate-300']],
  [['  공급자: ', 'text-slate-400'], ['"(주)바로상사"', 'text-teal-300']],
  [['  공급받는자: ', 'text-slate-400'], ['"(주)한빛유통"', 'text-teal-300']],
  [['  합계금액: ', 'text-slate-400'], ['1100000', 'text-violet-300']],
  [['})', 'text-slate-300']]
]
const steps = [
  { t: '발행 요청', s: '10:02:11', st: 'done' },
  { t: '국세청 전송', s: '10:02:12', st: 'done' },
  { t: '전송 완료', s: '승인번호 발급', st: 'cur' }
]
</script>

<template>
  <IllustStage :ratio="ratio" label="코드 한 번으로 전자세금계산서를 발행하고 국세청 전송 완료까지 처리 현황을 보여 주는 모습">
    <!-- 뒤: 코드 창 -->
    <div class="r4-code absolute top-[4%] right-[3%] w-[54%] overflow-hidden rounded-[1em]">
      <div class="flex items-center gap-[0.375em] border-b border-white/10 px-[1em] py-[0.6em]">
        <i class="size-[0.45em] rounded-full bg-white/20" /><i class="size-[0.45em] rounded-full bg-white/20" /><i class="size-[0.45em] rounded-full bg-white/20" />
        <span class="ml-[0.5em] font-mono text-[0.5625em] font-semibold tracking-[0.06em] text-slate-300">BAROBILL API</span>
        <span class="ml-auto rounded-full bg-emerald-400/15 px-[0.6em] py-[0.1em] font-mono text-[0.5em] font-semibold text-emerald-300">200 OK</span>
      </div>
      <div class="px-[1em] pt-[0.7em] pb-[4.2em] font-mono text-[0.625em] leading-[1.8]">
        <p v-for="(ln, i) in lines" :key="i" class="whitespace-pre"><span v-for="(t, j) in ln" :key="j" :class="t[1]">{{ t[0] }}</span></p>
      </div>
    </div>

    <!-- 가운데: 세금계산서 -->
    <div class="r4-card absolute top-[24%] left-[4%] w-[52%] rounded-[1.1em] p-[1.2em]">
      <div class="flex items-center gap-[0.55em]">
        <span class="grid size-[1.9em] place-items-center rounded-[0.55em] bg-[#eef3ff] text-primary"><UIcon name="i-tabler-file-invoice" class="size-[1.15em]" /></span>
        <span class="text-[0.9375em] font-bold text-[#1c2230]">전자세금계산서</span>
        <span class="ml-auto rounded-full bg-[#eef3ff] px-[0.65em] py-[0.2em] text-[0.5625em] font-semibold text-primary">정발행</span>
      </div>
      <dl class="mt-[1em] grid grid-cols-2 gap-x-[1em] gap-y-[0.75em] border-t border-[#eef1f6] pt-[0.9em] text-[0.6875em]">
        <div><dt class="text-[#9aa3b5]">공급자</dt><dd class="mt-[0.2em] font-semibold text-[#2a3140]">(주)바로상사</dd></div>
        <div><dt class="text-[#9aa3b5]">공급받는자</dt><dd class="mt-[0.2em] font-semibold text-[#2a3140]">(주)한빛유통</dd></div>
        <div class="col-span-2"><dt class="text-[#9aa3b5]">품목</dt><dd class="mt-[0.2em] font-medium text-[#2a3140]">클라우드 이용료 12월</dd></div>
      </dl>
      <div class="mt-[0.9em] flex items-baseline justify-between border-t border-[#eef1f6] pt-[0.8em]">
        <span class="text-[0.625em] text-[#9aa3b5]">합계금액</span>
        <span class="text-[1.15em] font-bold text-[#1c2230]">1,100,000<span class="text-[0.7em]">원</span></span>
      </div>
    </div>

    <!-- 앞: 처리 현황 -->
    <div class="r4-card absolute right-[5%] bottom-[5%] w-[36%] rounded-[1em] p-[0.9em]">
      <p class="text-[0.625em] font-semibold text-[#8a95aa]">처리 현황</p>
      <ol class="mt-[0.6em] space-y-[0.45em]">
        <li v-for="s in steps" :key="s.t" class="flex items-center gap-[0.55em] rounded-[0.65em] px-[0.5em] py-[0.42em]" :class="s.st === 'cur' ? 'r4-blue text-white' : 'bg-[#f6f8fb]'">
          <UIcon :name="s.st === 'cur' ? 'i-tabler-circle-check-filled' : 'i-tabler-check'" class="size-[1em]" :class="s.st === 'cur' ? '' : 'text-primary'" />
          <span class="text-[0.6875em] font-semibold" :class="s.st === 'cur' ? '' : 'text-[#2a3140]'">{{ s.t }}</span>
          <span class="ml-auto text-[0.5625em]" :class="s.st === 'cur' ? 'text-white/80' : 'font-mono text-[#9aa3b5]'">{{ s.s }}</span>
        </li>
      </ol>
    </div>
  </IllustStage>
</template>

<style src="./r4.css"></style>
