<script setup lang="ts">
/**
 * 1-13 구축형 02 구성도 — 설계서 v64 p-onprem-002 '우리 이미지 명세'.
 * 점선 경계 = 고객사 내부망: 자사 시스템 → 발행 모듈 · 전송엔진 · 수집 모듈(선택).
 * 경계 밖 국세청 · 홈택스, 번호 화살표 ① 국세청 전송 · ② 홈택스 수집. 바로빌 상자는 경계 밖, 데이터 흐름과 연결하지 않음.
 */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 488 / 380 })
const modules = [
  { name: '발행 모듈', icon: 'i-tabler-file-invoice' },
  { name: '전송엔진', icon: 'i-tabler-send' },
  { name: '수집 모듈', icon: 'i-tabler-download', opt: true }
]
</script>

<template>
  <IllustStage label="고객사 내부망 안의 자사 시스템과 발행 모듈·전송엔진·수집 모듈이 국세청 전송과 홈택스 수집을 직접 처리하는 구성도" :ratio="ratio" :units="26">
    <!-- 고객사 내부망 -->
    <div class="absolute top-[5%] left-[4%] h-[90%] w-[60%] rounded-[1.2em] border-2 border-dashed border-(--ui-border-accented) bg-default/50">
      <p class="absolute -top-[0.7em] left-[1em] bg-muted px-[0.5em] text-[0.625em] font-bold text-toned">고객사 내부망</p>
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <g class="text-(--ui-border-accented)" stroke="currentColor" stroke-width="1.3" vector-effect="non-scaling-stroke">
        <path d="M 34 30 V 38" vector-effect="non-scaling-stroke" /><path d="M 34 38 H 18 V 44 M 34 38 V 44 M 34 38 H 50 V 44" vector-effect="non-scaling-stroke" />
      </g>
      <g class="text-primary" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke">
        <path d="M 34 69 V 78 H 68 V 28 H 74" vector-effect="non-scaling-stroke" />
        <path d="M 74 58 H 60" stroke-dasharray="4 3" vector-effect="non-scaling-stroke" />
      </g>
    </svg>
    <span class="absolute top-[28%] left-[74%] -translate-y-1/2 text-primary"><UIcon name="i-tabler-caret-right-filled" class="size-[0.9em] -translate-x-1/2" /></span>
    <span class="absolute top-[58%] left-[60.5%] -translate-y-1/2 text-primary"><UIcon name="i-tabler-caret-left-filled" class="size-[0.9em] -translate-x-1/2" /></span>
    <span class="absolute top-[78%] left-[50%] grid size-[1.5em] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-[0.625em] font-bold text-white">1</span>
    <span class="absolute top-[58%] left-[67%] grid size-[1.5em] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-[0.625em] font-bold text-white">2</span>

    <!-- 자사 시스템 -->
    <div class="illust-float absolute top-[13%] left-[34%] flex w-[30%] -translate-x-1/2 items-center gap-[0.5em] rounded-[0.8em] bg-default px-[0.8em] py-[0.6em] ring-1 ring-default">
      <span class="grid size-[1.8em] place-items-center rounded-[0.45em] bg-muted text-toned"><UIcon name="i-tabler-device-desktop" class="size-[1.1em]" /></span>
      <b class="text-[0.75em] whitespace-nowrap text-highlighted">자사 시스템</b>
    </div>
    <!-- 모듈 3 -->
    <div class="absolute top-[44%] left-[8%] grid w-[52%] grid-cols-3 gap-[0.5em]">
      <div v-for="m in modules" :key="m.name" class="illust-float flex flex-col items-center rounded-[0.8em] bg-default px-[0.4em] py-[0.7em] text-center" :class="m.opt ? 'ring-1 ring-default ring-dashed' : 'ring-1 ring-accent-line'">
        <span class="grid size-[1.8em] place-items-center rounded-[0.45em]" :class="m.opt ? 'bg-muted text-muted' : 'bg-accent-soft text-accent'"><UIcon :name="m.icon" class="size-[1.1em]" /></span>
        <b class="mt-[0.4em] text-[0.625em] whitespace-nowrap text-highlighted">{{ m.name }}</b>
        <span v-if="m.opt" class="mt-[0.2em] rounded-full px-[0.6em] text-[0.5em] text-muted ring-1 ring-default">선택</span>
      </div>
    </div>
    <!-- 경계 밖: 국세청 · 홈택스 -->
    <div class="illust-float absolute top-[18%] right-[4%] flex w-[26%] items-center gap-[0.5em] rounded-[0.8em] bg-default px-[0.7em] py-[0.6em] ring-1 ring-default">
      <IllustMarkIcon mark="nts" class="size-[2em] shrink-0" /><span><b class="block text-[0.6875em] text-highlighted">국세청</b><span class="block text-[0.5em] text-muted">① 전송</span></span>
    </div>
    <div class="illust-float absolute top-[52%] right-[4%] flex w-[26%] items-center gap-[0.5em] rounded-[0.8em] bg-default px-[0.7em] py-[0.6em] ring-1 ring-default">
      <IllustMarkIcon mark="hometax" class="size-[2em] shrink-0" /><span><b class="block text-[0.6875em] text-highlighted">홈택스</b><span class="block text-[0.5em] text-muted">② 수집</span></span>
    </div>
    <!-- 바로빌(데이터 흐름과 연결하지 않음) -->
    <div class="absolute right-[4%] bottom-[6%] w-[26%] rounded-[0.8em] bg-muted px-[0.7em] py-[0.6em] ring-1 ring-default">
      <p class="flex items-center gap-[0.4em] text-[0.625em] font-bold text-toned"><UIcon name="i-tabler-code" class="size-[1.2em] text-primary" />바로빌</p>
      <p class="mt-[0.2em] text-[0.5em] leading-[1.4] text-muted">구축 · 업데이트 · 기술지원</p>
    </div>
  </IllustStage>
</template>
