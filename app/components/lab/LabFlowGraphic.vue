<script setup lang="ts">
/**
 * 상품 그래픽 시스템 — "고정 스타일 × 변동 요소"
 * 고정: 확정 메인(Figma 0·메인) 그래픽 문법 — 노드 3개(파란 사각 아이콘) · 1px 연결선 · 흰 문서 창 · 색 막대 · 상태 칩.
 *       컨셉은 lab.css의 --g-* (라운드·패널 면·그림자)만 바꾸고, A는 어두운 히어로 위라 어두운 도식 면(g-dark)을 쓴다.
 * 변동: subject(처리 흐름 3단계 · 문서 제목 · 행 라벨 · 상태). products.ts의 graphic.
 * 새 상품 그래픽 = 데이터만 추가. 스타일을 상품마다 손대지 않는다.
 */
import type { GraphicSubject } from '~/data/lab/products'
import type { LabConcept } from '~/data/lab/concepts'

const props = withDefaults(defineProps<{ subject: GraphicSubject; c: LabConcept; compact?: boolean }>(), { compact: false })
const f = computed(() => props.subject.flow)
const dark = computed(() => props.c === 'a')
</script>

<template>
  <figure class="relative w-full select-none" :aria-label="subject.message" role="img">
    <div class="relative mx-auto w-full max-w-[560px] overflow-hidden p-6 sm:p-8" :class="dark ? 'g-dark border border-white/10' : 'g-panel'">
      <div v-if="dark" class="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(51,105,231,.28),transparent)]" aria-hidden="true" />
      <!-- 흐름: 노드 3 + 연결선 -->
      <ol class="relative grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center">
        <template v-for="(s, i) in f" :key="s.label">
          <li class="l-rise flex flex-col items-center gap-2 text-center" :style="{ animationDelay: `${i * 120}ms` }">
            <span class="g-icon !size-11" :class="i !== 1 && (dark ? '!bg-white/10' : '!bg-[var(--g-node)] !text-[var(--l-accent)] ring-1 ring-[var(--g-node-line)]')" :style="i === 1 ? { boxShadow: '0 0 0 6px color-mix(in srgb, #3369e7 18%, transparent)' } : undefined"><UIcon :name="s.icon" class="size-5" /></span>
            <span class="whitespace-nowrap text-[13px] font-bold" :class="dark ? 'text-white' : 'l-ink'">{{ s.label }}</span>
            <span class="-mt-1 text-[11px]" :class="dark ? 'text-white/50' : 'l-ink-3'">{{ s.sub }}</span>
          </li>
          <li v-if="i < f.length - 1" class="relative -mt-12 w-6 sm:w-12" aria-hidden="true">
            <span class="g-conn block h-px w-full" />
            <span class="absolute right-0 top-1/2 size-1.5 -translate-y-1/2 translate-x-1/2 rotate-45 border-r border-t" :class="dark ? 'border-white/30' : 'border-[var(--g-conn)]'" />
          </li>
        </template>
      </ol>
      <!-- 가운데에서 문서로 내려오는 선 -->
      <div class="relative mx-auto h-8 w-px" aria-hidden="true"><span class="g-conn absolute inset-0" /></div>
      <!-- 문서 창 -->
      <div class="l-rise relative mx-auto w-full max-w-[400px] [animation-delay:380ms]">
        <LabGWindow :tab="subject.doc.title" :class="dark && '!border-white/10 !bg-[#141c30] [&_.g-tab]:!bg-white/10 [&_.g-tab]:!text-white/70 [&_.g-win-bar]:!border-white/10'">
          <dl class="space-y-3 px-5 py-4">
            <div v-for="(r, i) in subject.doc.rows" :key="r" class="flex items-center gap-4">
              <dt class="w-24 shrink-0 text-[12px]" :class="dark ? 'text-white/55' : 'l-ink-3'">{{ r }}</dt>
              <dd class="flex flex-1 gap-2" aria-hidden="true"><span class="g-bar" :class="i === 0 ? 'g-k' : 'g-v'" :style="{ width: `${62 - i * 14}%` }" /><span class="g-bar g-c" :style="{ width: `${18 + i * 6}%` }" /></dd>
            </div>
          </dl>
          <div class="flex items-center justify-between border-t px-5 py-3" :class="dark ? 'border-white/10' : 'border-[var(--g-win-line)]'">
            <span class="text-[11px]" :class="dark ? 'text-white/45' : 'l-ink-3'">상태</span>
            <span class="g-ok !font-sans"><UIcon name="i-tabler-circle-check-filled" class="mr-1 size-3.5" />{{ subject.doc.status }}</span>
          </div>
        </LabGWindow>
      </div>
    </div>
  </figure>
</template>
