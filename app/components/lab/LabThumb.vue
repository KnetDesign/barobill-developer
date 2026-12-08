<script setup lang="ts">
/**
 * 디자인 조각 축소 미리보기 — 기준 크기(baseW×baseH)로 렌더한 뒤 상자 폭에 맞춰 축소.
 * (조각은 container query 단위라 기준 크기를 고정해야 비율이 실제와 같다)
 */
import { useElementSize } from '@vueuse/core'
import type { LabLook } from '~/composables/useLabStore'

const props = withDefaults(defineProps<{ look: LabLook, baseW?: number, baseH?: number }>(), { baseW: 384, baseH: 320 })
const box = ref<HTMLElement>()
const { width, height } = useElementSize(box)
const scale = computed(() => {
  if (!width.value) return 0
  return Math.min(width.value / props.baseW, (height.value || Infinity) / props.baseH)
})
</script>

<template>
  <div ref="box" class="lab-thumb">
    <div
      class="lab-thumb-in"
      :style="{ width: `${baseW}px`, height: `${baseH}px`, transform: `translate(-50%, -50%) scale(${scale})`, opacity: scale ? 1 : 0 }"
    >
      <LabDesignRender v-bind="look" />
    </div>
  </div>
</template>

<style>
.lab-thumb { position: relative; width: 100%; height: 100%; overflow: hidden; }
.lab-thumb-in { position: absolute; left: 50%; top: 50%; transform-origin: center; }
</style>
