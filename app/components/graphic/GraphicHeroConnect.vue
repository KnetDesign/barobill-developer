<script setup lang="ts">
/**
 * 히어로 연결 개념 도식 — 우리 시스템(ERP·SaaS·쇼핑몰) ↔ 바로빌 API ↔ 국세청·은행·카드사·통신사.
 * 선형·평면(3D·글래스·글로우 없음). 노드는 HTML 텍스트(편집 가능), 연결선만 SVG.
 */
defineProps<{ left: string[], right: string[], caption?: string }>()
</script>

<template>
  <figure data-component="GraphicHeroConnect" class="w-full" :aria-label="caption">
    <div class="grid grid-cols-[minmax(0,1fr)_40px_auto_40px_minmax(0,1fr)] items-center sm:grid-cols-[minmax(0,1fr)_64px_auto_64px_minmax(0,1fr)]">
      <!-- 우리 시스템 -->
      <div class="flex flex-col gap-3" data-slot="sources">
        <p class="type-caption text-neutral-400">우리 시스템</p>
        <div v-for="n in left" :key="n" class="flex h-12 items-center gap-2 rounded-lg bg-white/[.06] px-4 text-small font-semibold text-white ring-1 ring-white/10 ring-inset">
          <UIcon name="i-lucide-monitor" class="size-4 shrink-0 text-neutral-400" />{{ n }}
        </div>
      </div>
      <svg viewBox="0 0 64 180" preserveAspectRatio="none" class="h-[180px] w-full" aria-hidden="true">
        <path d="M0 52 C 32 52, 32 90, 64 90 M0 108 C 32 108, 32 90, 64 90 M0 164 C 32 164, 32 90, 64 90" stroke="currentColor" class="text-white/25" fill="none" vector-effect="non-scaling-stroke" />
      </svg>
      <!-- 바로빌 API -->
      <div class="flex flex-col items-center gap-3 rounded-2xl bg-white px-5 py-6 text-center sm:px-7" data-slot="hub">
        <CapsuleSymbol :size="40" :glow="false" />
        <p class="type-small font-bold text-neutral-900">바로빌 API</p>
        <p class="font-mono text-[11px] leading-4 text-neutral-500">REST · SOAP</p>
      </div>
      <svg viewBox="0 0 64 220" preserveAspectRatio="none" class="h-[220px] w-full" aria-hidden="true">
        <path d="M0 110 C 32 110, 32 28, 64 28 M0 110 C 32 110, 32 84, 64 84 M0 110 C 32 110, 32 140, 64 140 M0 110 C 32 110, 32 196, 64 196" stroke="currentColor" class="text-white/25" fill="none" vector-effect="non-scaling-stroke" />
      </svg>
      <!-- 연동처 -->
      <div class="flex flex-col gap-2" data-slot="targets">
        <div v-for="n in right" :key="n" class="flex h-12 items-center gap-2 rounded-lg bg-white/[.06] px-4 text-small font-semibold text-white ring-1 ring-white/10 ring-inset">
          <span class="size-1.5 shrink-0 rounded-full bg-brand-400" />{{ n }}
        </div>
      </div>
    </div>
    <figcaption v-if="caption" class="sr-only">{{ caption }}</figcaption>
  </figure>
</template>
