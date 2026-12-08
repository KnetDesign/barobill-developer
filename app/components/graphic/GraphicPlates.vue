<script setup lang="ts">
/**
 * 적층 글래스 플레이트 — 바로빌 심볼 캡슐에서 파생한 그래픽 유닛 (스타일 DNA v0.1 · 제안)
 * 근거 핀: p21(적층 글래스), p22(엣지 글로우), p07(블루 브랜드 체계)
 * labels: 판마다 붙는 짧은 라벨(예: 발행·조회·발송). 장식이 아니라 연결 구조를 설명한다.
 */
const props = withDefaults(defineProps<{ count?: number, glow?: number, labels?: string[], tone?: 'dark' | 'light' }>(), { count: 3, glow: 0.6, tone: 'dark' })
const plates = computed(() => Array.from({ length: props.count }, (_, i) => ({ i, label: props.labels?.[i], top: i === props.count - 1 })))
</script>

<template>
  <div class="gp" :data-tone="tone" :style="{ '--g': glow, '--n': count }" aria-hidden="true">
    <div class="gp-stage">
      <div v-for="p in plates" :key="p.i" class="gp-plate bb-r-edge" :class="[tone === 'dark' ? 'bb-r-glass' : 'bb-r-glass-light', p.top && 'is-top']" :style="{ '--i': p.i }">
        <span v-if="p.label" class="gp-label">{{ p.label }}</span>
      </div>
      <div class="gp-shadow" />
    </div>
  </div>
</template>

<style scoped>
.gp { position: relative; width: 100%; aspect-ratio: 1; display: grid; place-items: center; container-type: inline-size; }
.gp-stage { position: relative; width: 58%; aspect-ratio: 1; transform: rotateX(58deg) rotateZ(-45deg); transform-style: preserve-3d; }
.gp-plate { position: absolute; inset: 0; border-radius: 18%; transform: translateZ(calc(var(--i) * 11cqi)); }
.gp-plate.is-top { background: linear-gradient(150deg, rgb(110 170 255 / calc(.25 + var(--g) * .4)), rgb(30 80 230 / calc(.2 + var(--g) * .35)) 60%, rgb(20 50 200 / .25)); box-shadow: inset 0 1px 0 rgb(255 255 255 / .5), 0 0 calc(var(--g) * 60px) rgb(60 140 255 / calc(var(--g) * .6)); }
.gp[data-tone="light"] .gp-plate.is-top { background: linear-gradient(150deg, #6fa0ff, #1f4fe0); box-shadow: 0 0 calc(var(--g) * 50px) rgb(31 79 224 / calc(var(--g) * .45)); }
.gp-shadow { position: absolute; inset: 6%; border-radius: 18%; transform: translateZ(-4cqi); background: rgb(0 10 60 / .55); filter: blur(24px); }
.gp[data-tone="light"] .gp-shadow { background: rgb(14 47 184 / .22); }
.gp-label { position: absolute; left: 12%; bottom: 12%; font-size: clamp(9px, 3.6cqi, 13px); font-weight: 600; color: rgb(255 255 255 / .82); letter-spacing: .02em; }
.gp[data-tone="light"] .gp-label { color: #0b1f6b; }
.gp[data-tone="light"] .is-top .gp-label { color: #fff; }
</style>
