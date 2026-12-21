<script setup lang="ts">
/**
 * 상품 이미지 공통 장면 — 내용은 app/data/illustrations.ts.
 * - 카드 구도: 뒤(왼쪽 위) = 맥락(업무 화면 · 달력), 앞(오른쪽 아래) = 결과물.
 * - Hero 구도(scene.code 있음, 설계서 v64 예시 B 계열): 업무 화면(뒤) + 짙은 남색 BAROBILL API 코드 창(왼쪽 아래) + 결과 카드(오른쪽 앞) + 기관·형식 타일(오른쪽 위).
 *   업무 화면이 없으면 코드 창이 왼쪽 아래, 결과물이 오른쪽 위(REF-119 · 157 · 161 · 165).
 * 기관 관련(국세청·홈택스) 장면은 인장을 연하게 깐다.
 */
import type { IllustSceneConfig } from './types'
const props = defineProps<{ scene: IllustSceneConfig }>()
const kind = computed(() => props.scene.front.kind)
const frontW = computed(() => ({ phone: 'w-[36%]', status: 'w-[46%]', verify: 'w-[44%]' } as Record<string, string>)[kind.value] ?? 'w-[42%]')
const backW = computed(() => props.scene.back?.kind === 'calendar' ? 'w-[42%]' : 'w-[56%]')
const hero = computed(() => !!props.scene.code)
const heroFront = computed(() => {
  if (props.scene.back) return ['right-[4%] bottom-[7%]', kind.value === 'phone' ? 'w-[30%]' : kind.value === 'status' ? 'w-[40%]' : 'w-[42%]']
  return kind.value === 'phone' ? ['right-[8%] top-[7%]', 'w-[32%]'] : ['right-[4%] top-[9%]', 'w-[44%]']
})
</script>

<template>
  <IllustStage :label="scene.label" :units="hero && !scene.back ? 31 : 37.5">
    <template v-if="hero">
      <IllustBlockView v-if="scene.back" :b="scene.back" class="absolute top-[5%] left-[4%] w-[58%]" />
      <div v-if="scene.tiles?.length" class="absolute flex flex-wrap gap-[0.4em]" :class="scene.back ? 'top-[6%] right-[4%] w-[33%] justify-end' : 'bottom-[7%] left-[4%] w-[54%]'">
        <span v-for="t in scene.tiles" :key="t.label" class="inline-flex items-center gap-[0.3em] rounded-[0.5em] px-[0.55em] py-[0.35em] text-[0.5625em] font-semibold whitespace-nowrap ring-1" :class="t.more ? 'bg-muted text-muted ring-default' : 'bg-default text-toned ring-default'">
          <UIcon v-if="t.icon" :name="t.icon" class="size-[1.2em] text-accent" />{{ t.label }}
        </span>
      </div>
      <IllustCodeDark v-bind="scene.code!" class="illust-float absolute left-[4%]" :class="scene.back ? 'bottom-[6%] w-[46%]' : scene.tiles?.length ? 'top-[18%] w-[54%]' : 'top-1/2 w-[54%] -translate-y-1/2'" />
      <div class="illust-float absolute rounded-[0.875em]" :class="heroFront">
        <IllustBlockView :b="scene.front" class="relative" />
        <IllustChip v-if="scene.chip" :label="scene.chip.label" :icon="scene.chip.icon ?? 'i-tabler-circle-check-filled'" class="absolute -top-[1em] right-[1em]" />
        <div v-if="scene.seal && kind === 'doc'" class="pointer-events-none absolute right-[6%] bottom-[22%] aspect-square w-[24%] opacity-60"><IllustSeal faint class="size-full text-[0.8em]" /></div>
      </div>
    </template>
    <template v-else>
      <IllustSeal v-if="scene.seal" faint class="absolute right-[3%] bottom-[3%] w-[24%]" />
      <IllustBlockView v-if="scene.back" :b="scene.back" class="absolute top-[6%] left-[6%]" :class="backW" />
      <div class="illust-float absolute right-[6%] rounded-[0.875em]" :class="[frontW, kind === 'status' ? 'bottom-[12%]' : 'bottom-[7%]']">
        <IllustBlockView :b="scene.front" class="relative" />
        <IllustChip v-if="scene.chip" :label="scene.chip.label" :icon="scene.chip.icon ?? 'i-tabler-circle-check-filled'" class="absolute -top-[1em] right-[1em]" />
      </div>
    </template>
  </IllustStage>
</template>
