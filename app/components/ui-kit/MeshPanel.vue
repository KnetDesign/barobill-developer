<script setup lang="ts">
/** type1 시각물 패널 — 메시 그라디언트 면 (02-1·02-2·02-3 공통). tone으로 색 변주 */
withDefaults(defineProps<{ tone?: 'sky' | 'iris' | 'ocean' }>(), { tone: 'sky' })
</script>

<template>
  <div class="mesh relative isolate overflow-hidden rounded-3xl" :class="`mesh-${tone}`">
    <slot />
  </div>
</template>

<style scoped>
.mesh { background-color: #dbe7ff; }
.mesh-sky { background-image: radial-gradient(at 18% 12%, #f2f6ff 0, transparent 46%), radial-gradient(at 88% 18%, #a5bdff 0, transparent 50%), radial-gradient(at 70% 92%, #6d94ff 0, transparent 55%), linear-gradient(160deg, #e5ecff, #b9ccff); }
.mesh-iris { background-image: radial-gradient(at 12% 20%, #f2f6ff 0, transparent 45%), radial-gradient(at 90% 85%, #c4b5fd 0, transparent 50%), radial-gradient(at 70% 10%, #a5bdff 0, transparent 50%), linear-gradient(150deg, #e5ecff, #d6d4ff); }
.mesh-ocean { background-image: radial-gradient(at 20% 15%, #e5f4ff 0, transparent 45%), radial-gradient(at 85% 30%, #8fc2ff 0, transparent 50%), radial-gradient(at 50% 100%, #2354db 0, transparent 60%), linear-gradient(170deg, #cfe0ff, #7fa6ff); }
:global(.dark) .mesh { filter: saturate(.9) brightness(.82); }
</style>
