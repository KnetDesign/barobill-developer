<script setup lang="ts">
/** type1 시각물 패널 — 메시 그라디언트 면 (02-1·02-2·02-3 공통). tone으로 색 변주 */
withDefaults(defineProps<{ tone?: 'sky' | 'iris' | 'ocean' | 'console' | 'mist' }>(), { tone: 'sky' })
</script>

<template>
  <div class="mesh relative isolate overflow-hidden rounded-2xl" :class="`mesh-${tone}`">
    <slot />
  </div>
</template>

<style scoped>
.mesh { background-color: #dbe7ff; }
.mesh-sky { background-image: radial-gradient(at 18% 12%, #f2f6ff 0, transparent 46%), radial-gradient(at 88% 18%, #a5bdff 0, transparent 50%), radial-gradient(at 70% 92%, #6d94ff 0, transparent 55%), linear-gradient(160deg, #e5ecff, #b9ccff); }
.mesh-iris { background-image: radial-gradient(at 12% 20%, #f2f6ff 0, transparent 45%), radial-gradient(at 90% 85%, #c4b5fd 0, transparent 50%), radial-gradient(at 70% 10%, #a5bdff 0, transparent 50%), linear-gradient(150deg, #e5ecff, #d6d4ff); }
.mesh-ocean { background-image: radial-gradient(at 20% 15%, #e5f4ff 0, transparent 45%), radial-gradient(at 85% 30%, #8fc2ff 0, transparent 50%), radial-gradient(at 50% 100%, #2354db 0, transparent 60%), linear-gradient(170deg, #cfe0ff, #7fa6ff); }
:global(.dark) .mesh:not(.mesh-console) { filter: saturate(.9) brightness(.82); }
/* Light 메인용: 밝은 미스트 패널 (기준 보드 primary 50~200 · light #EBF1FF) */
.mesh-mist { background-image: radial-gradient(at 15% 10%, #ffffff 0, transparent 45%), radial-gradient(at 90% 20%, #ccd9ff 0, transparent 50%), radial-gradient(at 70% 95%, #e5ecff 0, transparent 55%), linear-gradient(160deg, #f2f6ff, #ebf1ff); box-shadow: inset 0 0 0 1px #e5ecff; }
/* (보관) 어두운 콘솔 패널 (밝은 페이지에 대비) */
.mesh-console { background-color: #0b1b47; background-image: radial-gradient(at 80% 10%, rgba(41,98,255,.45), transparent 50%), radial-gradient(at 10% 90%, rgba(109,148,255,.25), transparent 55%), linear-gradient(rgba(165,189,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(165,189,255,.07) 1px, transparent 1px); background-size: auto, auto, 32px 32px, 32px 32px; }
.mesh-console :deep(.glass) { background: rgba(17, 33, 82, .92); box-shadow: 0 0 0 1px rgba(165,189,255,.18) inset, 0 24px 48px -24px rgba(0,0,0,.6); }
.mesh-console :deep(.glass .text-highlighted), .mesh-console :deep(.glass .text-default) { color: #fff; }
.mesh-console :deep(.glass .text-muted), .mesh-console :deep(.glass .text-toned) { color: #9fb0d9; }
.mesh-console :deep(.glass .bg-elevated), .mesh-console :deep(.glass .bg-muted) { background: rgba(255,255,255,.08); }
.mesh-console :deep(.glass .border-default) { border-color: rgba(165,189,255,.16); }
.mesh-console :deep(svg path[stroke="#2962ff"]) { stroke: #6d94ff; }
</style>
