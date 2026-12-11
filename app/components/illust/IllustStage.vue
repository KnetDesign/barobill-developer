<script setup lang="ts">
/**
 * 상품/이미지 박스 일러스트 공통 무대.
 * - 박스 크기에 상관없이 그림 비율(ratio)을 유지한 채 가운데 맞춤(contain) — 1em = 캔버스 폭/37.5(600px 폭에서 16px).
 * - 늘 밝은 톤(사용자 2026-12-11: 다크 느낌 없이) — .light 스코프로 시맨틱 토큰을 라이트 값에 고정하고,
 *   사이트 다크모드·브랜드 다크 면 안에서도 옅은 브랜드 바탕의 '그림'으로 보인다.
 */
withDefaults(defineProps<{ label: string, ratio?: number }>(), { ratio: 1.6 })
</script>

<template>
  <div class="illust light relative size-full overflow-hidden" role="img" :aria-label="label" data-component="IllustStage" :style="{ '--r': ratio }">
    <div class="illust-glow pointer-events-none absolute inset-0" aria-hidden="true" />
    <div class="illust-canvas absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      <slot />
    </div>
  </div>
</template>

<style>
.illust { container-type: size; color-scheme: light; background: linear-gradient(160deg, var(--color-brand-50) 0%, #eef2fa 100%); color: var(--ui-text); }
.illust-canvas {
  width: min(100cqw, calc(100cqh * var(--r)));
  aspect-ratio: var(--r);
  font-size: calc(min(100cqw, calc(100cqh * var(--r))) / 37.5);
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.illust-glow {
  background:
    radial-gradient(60% 70% at 72% 28%, color-mix(in oklab, var(--bb-accent) 18%, transparent), transparent 70%),
    radial-gradient(50% 60% at 18% 85%, color-mix(in oklab, var(--bb-accent) 8%, transparent), transparent 70%);
}
/* 떠 있는 층 그림자 — 라이트는 남색 그림자, 다크는 검정 + 1px 테두리로 층을 나눈다 */
.illust-float { box-shadow: 0 1.25em 2.5em -1em rgb(15 23 42 / .22), 0 .25em .75em -.25em rgb(15 23 42 / .08); }

</style>
