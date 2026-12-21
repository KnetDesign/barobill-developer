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
    radial-gradient(60% 70% at 50% 45%, rgb(255 255 255 / .95), rgb(255 255 255 / 0) 70%),
    linear-gradient(160deg, #eef3ff 0%, #f5f7ff 55%, #edf2fe 100%);
}
/* 레퍼런스 2 카드 그림자 — 블루 톤으로 넓고 옅게 */
.r2-shadow { box-shadow: 0 0.2em 0.5em rgb(41 98 255 / .06), 0 1.4em 3em -0.8em rgb(41 98 255 / .22); }
.r2-shadow-sm { box-shadow: 0 0.15em 0.4em rgb(41 98 255 / .08), 0 0.8em 1.6em -0.6em rgb(41 98 255 / .28); }
.r2-blue { background: linear-gradient(180deg, #5b8cff 0%, #2962ff 100%); }
.r2-navy { background: linear-gradient(180deg, #2f4ea8 0%, #17307a 100%); }
.r2-green { background: linear-gradient(180deg, #34d399 0%, #10b981 100%); }
</style>
