<script setup lang="ts">
/**
 * 비교 실험용 축소 히어로 — 메인 01 히어로의 확정 카피(H1·CTA)로 한 변수만 바꿔 렌더한다.
 * depth: 0 깊은 네이비 · 1 기본 · 2 코발트 면 / glow: 0 약 · 1 중 · 2 강 / medium: plates · ui · mix
 */
const props = withDefaults(defineProps<{ depth?: number, glow?: number, medium?: 'plates' | 'ui' | 'mix' }>(), { depth: 1, glow: 1, medium: 'plates' })
const g = computed(() => [0.12, 0.6, 1][props.glow] ?? 0.62)
</script>

<template>
  <div class="@container bb-r-field bb-r-grain relative overflow-hidden text-white" :data-depth="depth" :style="{ '--glow': g }">
    <div class="grid min-h-[300px] items-center gap-4 p-[6cqi] @[400px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div class="relative z-10">
        <p class="text-[clamp(10px,1.6cqi,13px)] font-bold text-[#9fc0ff]">기업 업무·데이터 연동 · SINCE 2009</p>
        <p class="mt-[1.6cqi] text-[clamp(18px,4.8cqi,40px)] font-extrabold leading-[1.18] tracking-[-.025em]">기술의 연결,<br>더 큰 비즈니스 가치</p>
        <div class="mt-[3cqi] flex flex-wrap gap-2">
          <span class="rounded-md bg-[#2f63ff] px-[2.4cqi] py-[1.2cqi] text-[clamp(10px,1.7cqi,14px)] font-semibold">테스트 시작하기</span>
          <span class="rounded-md px-[2.4cqi] py-[1.2cqi] text-[clamp(10px,1.7cqi,14px)] font-semibold ring-1 ring-white/40">견적 문의</span>
        </div>
      </div>
      <div class="relative grid place-items-center">
        <GraphicPlates v-if="medium !== 'ui'" :glow="g" :labels="['조회', '발송', '발행']" class="max-w-[300px]" />
        <GraphicApiPanel v-if="medium === 'ui'" />
        <div v-if="medium === 'mix'" class="absolute bottom-[8%] right-0 w-[62%]"><GraphicApiPanel class="scale-[.82] origin-bottom-right" /></div>
      </div>
    </div>
  </div>
</template>
