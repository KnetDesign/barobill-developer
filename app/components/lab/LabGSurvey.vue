<script setup lang="ts">
/**
 * 03 왼쪽 — Sky 그라디언트 면 + 설문 카드 "바로빌을 선택한 이유"(사용자 컨셉 그대로)
 * 막대는 숫자 없이 길이만, 6:3:1, 1위 굵게. 응답 수·복수 선택 표기 없음.
 */
const rows = [{ t: '단가', w: 100 }, { t: '개발 환경', w: 50 }, { t: '서비스 범위', w: 16.7 }]
</script>

<template>
  <div v-reveal class="g-panel g-tone-atmos relative grid aspect-[696/712] w-full place-items-center p-6 max-sm:aspect-[4/5] sm:p-12">
    <figure class="g-win w-full max-w-[440px] p-7 sm:p-9" data-pop style="--pd: 150ms" aria-label="바로빌을 선택한 이유: 1위 단가, 2위 개발 환경, 3위 서비스 범위">
      <p class="text-[20px] font-bold tracking-[-0.02em] l-ink sm:text-[22px]">바로빌을 선택한 이유</p>
      <ol class="mt-7 space-y-5">
        <li v-for="(r, i) in rows" :key="r.t" class="grid grid-cols-[32px_96px_1fr] items-center gap-3">
          <span class="g-num !size-8 !text-[13px]">{{ i + 1 }}</span>
          <span class="text-[15px] l-ink" :class="i === 0 ? 'font-extrabold' : 'font-medium l-ink-2'">{{ r.t }}</span>
          <span class="h-2.5"><span class="block h-full rounded-full" :class="i === 0 ? 'g-hi' : 'bg-[#a9c8ff]'" :style="{ width: `${r.w}%`, opacity: i === 2 ? 0.8 : 1, '--gd': `${350 + i * 150}ms` }" data-grow /></span>
        </li>
      </ol>
      <p class="mt-7 text-[12px] l-ink-3">2026년 10월 연동 경험 설문</p>
    </figure>
  </div>
</template>
