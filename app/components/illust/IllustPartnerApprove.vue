<script setup lang="ts">
/**
 * 1-1 02 카드3 · 공급자·공급받는자 정산 — REF-135(설계서 v64 추천 1): 역발행 단계 타임라인 + 세금계산서 작성(역발행) 서식.
 * (상세 사양 표: 역발행 = 공급자가 바로빌 회원사일 때) 거래처·금액은 가상 예시.
 */
const steps = [
  { t: '작성', d: '우리 플랫폼', s: 'done' },
  { t: '승인 요청', d: '공급자에게', s: 'done' },
  { t: '공급자 승인', d: '바로공방', s: 'now' },
  { t: '발행 · 전송', d: '국세청', s: 'next' }
]
</script>

<template>
  <IllustStage label="플랫폼이 세금계산서를 역발행으로 작성하고 공급자 승인을 거쳐 발행하는 단계">
    <IllustWindow title="세금계산서 작성 (역발행)" icon="i-tabler-file-pencil" class="absolute top-[6%] left-[5%] w-[56%]">
      <div class="space-y-[0.55em] p-[1em] text-[0.625em]">
        <div v-for="f in [['공급자', '바로공방'], ['공급받는자', '우리 플랫폼'], ['합계금액', '3,300,000원']]" :key="f[0]" class="flex items-center gap-[0.8em]">
          <span class="w-[5em] shrink-0 text-muted">{{ f[0] }}</span>
          <span class="flex-1 rounded-[0.4em] px-[0.7em] py-[0.35em] font-semibold text-highlighted ring-1 ring-default tabular-nums">{{ f[1] }}</span>
        </div>
        <span class="mt-[0.3em] flex items-center justify-center rounded-[0.45em] bg-accent-soft py-[0.45em] font-semibold text-accent">승인 요청 보내기</span>
      </div>
    </IllustWindow>
    <ol class="illust-float absolute top-[14%] right-[5%] w-[33%] rounded-[0.875em] bg-default px-[1em] py-[0.8em] ring-1 ring-default">
      <li v-for="(s, i) in steps" :key="s.t" class="relative flex gap-[0.6em] pb-[0.7em] last:pb-0">
        <span v-if="i < steps.length - 1" class="absolute top-[1.5em] bottom-0 left-[0.6em] w-px" :class="s.s === 'done' ? 'bg-primary' : 'bg-accented'" />
        <span class="relative grid size-[1.25em] shrink-0 place-items-center rounded-full" :class="s.s === 'next' ? 'bg-default ring-1 ring-accented' : 'bg-primary text-inverted'">
          <UIcon v-if="s.s === 'done'" name="i-tabler-check" class="size-[0.8em]" /><i v-else-if="s.s === 'now'" class="size-[0.4em] rounded-full bg-white" />
        </span>
        <span><span class="block text-[0.625em] font-bold" :class="s.s === 'next' ? 'text-muted' : 'text-highlighted'">{{ s.t }}</span><span class="block text-[0.5625em] text-muted">{{ s.d }}</span></span>
      </li>
    </ol>
  </IllustStage>
</template>
