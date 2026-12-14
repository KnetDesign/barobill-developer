<script setup lang="ts">
/**
 * 상품/이미지 박스 일러스트 공통 무대.
 * - 박스 크기에 상관없이 그림 비율(ratio)을 유지한 채 가운데 맞춤(contain) — 1em = 캔버스 폭/units(기본 37.5: 600px 폭에서 16px · 메인 WHY 카드는 20: 320px 폭에서 16px).
 * - 늘 밝은 톤(사용자 2026-12-11: 다크 느낌 없이) — .light 스코프로 시맨틱 토큰을 라이트 값에 고정.
 * - 바탕 없음(사용자 2026-12-11 3차) — 박스 바탕은 BbImageBox가 맡는다. 메인 02 카드처럼 평면 · 1px 선 · 여백 위주.
 */
withDefaults(defineProps<{ label: string, ratio?: number, units?: number }>(), { ratio: 1.6, units: 37.5 })
</script>

<template>
  <div class="illust light relative size-full overflow-hidden text-left" role="img" :aria-label="label" data-component="IllustStage" :style="{ '--r': ratio, '--u': units }">
    <div class="illust-canvas absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      <slot />
    </div>
  </div>
</template>

<style>
.illust { container-type: size; color-scheme: light; color: var(--ui-text); }
.illust-canvas {
  width: min(100cqw, calc(100cqh * var(--r)));
  aspect-ratio: var(--r);
  font-size: calc(min(100cqw, calc(100cqh * var(--r))) / var(--u, 37.5));
  line-height: 1.4;
  letter-spacing: -0.01em;
}
/* 겹친 앞 층만 아주 옅은 그림자 — 메인 02 카드처럼 1px 선이 주인공 */
.illust-float { box-shadow: 0 0.75em 1.75em -1em rgb(15 23 42 / .16); }

</style>
