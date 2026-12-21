<script setup lang="ts">
/**
 * 레퍼런스 2(REF-138~142) 스타일 무대 — 옅은 블루 바탕 + 가운데 흰 빛.
 * 상세 화면 대신 스켈레톤 막대 · 큰 아이콘 · 버튼 1개로 '한눈에 인지'되게 그린다(사용자 2026-12-21).
 */
withDefaults(defineProps<{ label: string, ratio?: number, units?: number }>(), { ratio: 1.6, units: 30 })
</script>

<template>
  <div class="r2 relative size-full overflow-hidden">
    <IllustStage :label="label" :ratio="ratio" :units="units">
      <slot />
    </IllustStage>
  </div>
</template>

<style>
.r2 {
  background:
    radial-gradient(42% 55% at 22% 18%, rgb(255 255 255 / .9), rgb(255 255 255 / 0) 70%),
    radial-gradient(70% 80% at 50% 55%, rgb(255 255 255 / .55), rgb(255 255 255 / 0) 75%),
    radial-gradient(circle at 1px 1px, rgb(41 98 255 / .09) 1px, transparent 1.2px) 0 0 / 14px 14px,
    linear-gradient(160deg, #eef3ff 0%, #f4f7ff 55%, #ecf1fe 100%);
}
/* 레퍼런스 2 카드 그림자 — 3겹 블루 틴트 + 1px 헤어라인 + 위쪽 안쪽 하이라이트(리서치 2026-12-21: Stripe 계열 다층 그림자) */
.r2-shadow { box-shadow: inset 0 1px 0 rgb(255 255 255 / .9), 0 0 0 1px rgb(16 24 64 / .05), 0 1px 2px rgb(16 24 64 / .06), 0 0.7em 2em -0.5em rgb(41 98 255 / .16), 0 2em 4em -1em rgb(16 24 64 / .10); }
.r2-shadow-sm { box-shadow: 0 0 0 1px rgb(16 24 64 / .04), 0 1px 2px rgb(16 24 64 / .08), 0 0.6em 1.4em -0.4em rgb(41 98 255 / .26); }
/* 표에서 주인공 한 줄을 창 밖으로 살짝 들어 올린다 — 2단 깊이(창 + 떠오른 줄) */
.r2-lift { box-shadow: 0 0 0 1px rgb(41 98 255 / .28), 0 0.15em 0.3em rgb(16 24 64 / .06), 0 0.9em 1.8em -0.5em rgb(41 98 255 / .32); }
.r2-blue { background: linear-gradient(180deg, #5b8cff 0%, #2962ff 100%); }
.r2-navy { background: linear-gradient(180deg, #2f4ea8 0%, #17307a 100%); }
.r2-green { background: linear-gradient(180deg, #34d399 0%, #10b981 100%); }
</style>
