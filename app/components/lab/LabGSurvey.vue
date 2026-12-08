<script setup lang="ts">
/**
 * 03 왼쪽 — 이미지 자리(미정) + 설문 결과 노드 "바로빌을 선택한 이유"
 * 막대는 숫자 없이 길이만, 6:3:1, 1위 굵고 진하게. 응답 수·복수 선택 표기 없음(화면설계서).
 * 확정 메인의 번호 원 + 파란 막대 문법.
 */
const rows = [{ t: '단가', w: 100 }, { t: '개발 환경', w: 50 }, { t: '서비스 범위', w: 16.7 }]
</script>

<template>
  <div class="relative">
    <div class="g-panel relative grid aspect-[696/712] w-full place-items-center max-sm:aspect-[4/5]">
      <!-- 이미지 자리: 무엇을 넣을지 미정 → 확정 메인의 '비용 0' 문법으로 임시 구성 -->
      <div class="absolute right-[8%] top-[10%] w-[58%]" aria-hidden="true">
        <LabGWindow label="console · 요금">
          <div class="space-y-3 p-4">
            <div v-for="r in ['월 기본료', '연동비 · 도입비', '유지보수비 · 기술지원비']" :key="r" class="flex items-center justify-between gap-3 border-b border-[var(--g-win-line)] pb-3 last:border-b-0 last:pb-0">
              <span class="text-[12px] l-ink-2">{{ r }}</span><span class="text-[13px] font-extrabold text-[var(--l-accent)]">0원</span>
            </div>
          </div>
        </LabGWindow>
      </div>
      <span class="l-tbd absolute right-[8%] top-[3.5%]">이미지 미정 · 임시 구성</span>
    </div>
    <!-- 설문 노드 (440) -->
    <figure class="l-card relative z-10 -mt-24 ml-4 w-[min(440px,90%)] p-6 sm:p-7 lg:absolute lg:bottom-[8%] lg:left-[6%] lg:m-0" aria-label="바로빌을 선택한 이유: 1위 단가, 2위 개발 환경, 3위 서비스 범위">
      <p class="text-[12px] font-semibold text-[var(--l-accent)]">2026년 10월 연동 경험 설문</p>
      <p class="mt-1 text-[20px] font-bold tracking-[-0.02em] l-ink">바로빌을 선택한 이유</p>
      <ol class="mt-6 space-y-5">
        <li v-for="(r, i) in rows" :key="r.t" class="flex items-center gap-4">
          <span class="g-num !size-8 !text-[13px]" :class="i === 0 && '!bg-[var(--l-accent)] !text-white'">{{ i + 1 }}</span>
          <span class="flex-1">
            <span class="block text-[14px] l-ink" :class="i === 0 ? 'font-extrabold' : 'font-medium l-ink-2'">{{ r.t }}</span>
            <span class="mt-2 block h-2.5 overflow-hidden rounded-full bg-[var(--l-bg-alt)]"><span class="block h-full rounded-full bg-[var(--l-accent)]" :style="{ width: `${r.w}%`, opacity: i === 0 ? 1 : i === 1 ? 0.55 : 0.35 }" /></span>
          </span>
        </li>
      </ol>
    </figure>
  </div>
</template>
