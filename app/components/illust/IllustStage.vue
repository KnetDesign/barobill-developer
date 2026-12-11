<script setup lang="ts">
/**
 * 상품/이미지 박스 일러스트 공통 무대.
 * - 박스 크기에 상관없이 그림 비율(ratio)을 유지한 채 가운데 맞춤(contain) — 1em = 캔버스 폭/37.5(600px 폭에서 16px).
 * - 배경은 투명 + 아주 옅은 Primary 빛. 박스 바탕(bg-elevated · brand-surface)은 BbImageBox가 맡는다.
 * - 색은 시맨틱 토큰만 쓰므로 Light/Dark · 브랜드 다크 면에서 자동으로 바뀐다.
 */
withDefaults(defineProps<{ label: string, ratio?: number }>(), { ratio: 1.6 })
</script>

<template>
  <div class="illust relative size-full overflow-hidden" role="img" :aria-label="label" data-component="IllustStage" :style="{ '--r': ratio }">
    <div class="illust-glow pointer-events-none absolute inset-0" aria-hidden="true" />
    <div class="illust-canvas absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      <slot />
    </div>
  </div>
</template>

<style>
.illust { container-type: size; }
.illust-canvas {
  width: min(100cqw, calc(100cqh * var(--r)));
  aspect-ratio: var(--r);
  font-size: calc(min(100cqw, calc(100cqh * var(--r))) / 37.5);
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.illust-glow {
  background:
    radial-gradient(60% 70% at 72% 28%, color-mix(in oklab, var(--bb-accent) 14%, transparent), transparent 70%),
    radial-gradient(50% 60% at 18% 85%, color-mix(in oklab, var(--bb-accent) 8%, transparent), transparent 70%);
}
/* 떠 있는 층 그림자 — 라이트는 남색 그림자, 다크는 검정 + 1px 테두리로 층을 나눈다 */
.illust-float { box-shadow: 0 1.25em 2.5em -1em rgb(15 23 42 / .22), 0 .25em .75em -.25em rgb(15 23 42 / .08); }
.dark .illust-float, .bb-surface-dark .illust-float { box-shadow: 0 1.25em 2.5em -1em rgb(0 0 0 / .6); }
/* 백엔드 코드 패널 — 짙은 남색(brand-950) 고정, 라이트/다크 공통 */
.illust-code { background: var(--color-brand-950); }
</style>
