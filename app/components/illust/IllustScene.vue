<script setup lang="ts">
/**
 * 상품 이미지 공통 장면 — 모든 상품이 같은 구도: 뒤(왼쪽 위) = 맥락(업무 화면 · API 콘솔 · 달력), 앞(오른쪽 아래) = 결과물.
 * 기관 관련(국세청·홈택스) 장면은 인장을 연하게 우측 하단 뒤에 깐다. 내용은 app/data/illustrations.ts.
 */
import type { IllustSceneConfig } from './types'
const props = defineProps<{ scene: IllustSceneConfig }>()
const frontW = computed(() => ({ phone: 'w-[36%]', status: 'w-[46%]', verify: 'w-[44%]' } as Record<string, string>)[props.scene.front.kind] ?? 'w-[42%]')
const backW = computed(() => props.scene.back.kind === 'calendar' ? 'w-[42%]' : 'w-[56%]')
</script>

<template>
  <IllustStage :label="scene.label">
    <IllustSeal v-if="scene.seal" faint class="absolute right-[3%] bottom-[3%] w-[24%]" />
    <IllustBlockView :b="scene.back" class="absolute top-[6%] left-[6%]" :class="backW" />
    <div class="illust-float absolute right-[6%] rounded-[0.875em]" :class="[frontW, scene.front.kind === 'status' ? 'bottom-[12%]' : 'bottom-[7%]']">
      <IllustBlockView :b="scene.front" class="relative" />
      <IllustChip v-if="scene.chip" :label="scene.chip.label" :icon="scene.chip.icon ?? 'i-tabler-circle-check-filled'" class="absolute -top-[1em] right-[1em]" />
    </div>
  </IllustStage>
</template>
