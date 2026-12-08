<script setup lang="ts">
/**
 * 상품 그래픽 시스템 — "고정 스타일 × 변동 요소"
 * 고정: 컨셉별 레시피(색·라운드·투명도·그림자·아이콘 스타일·밀도). 이 파일의 마크업/스타일.
 * 변동: subject(처리 흐름 3단계 · 문서 제목 · 상태 · 행 라벨). products.ts의 graphic.
 * 새 상품 그래픽 = 데이터만 추가. 스타일을 상품마다 손대지 않는다.
 */
import type { GraphicSubject } from '~/data/lab/products'
import type { LabConcept } from '~/data/lab/concepts'

const props = withDefaults(defineProps<{ subject: GraphicSubject; c: LabConcept; compact?: boolean }>(), { compact: false })
const f = computed(() => props.subject.flow)
</script>

<template>
  <figure class="relative w-full select-none" :aria-label="subject.message" role="img">
    <!-- ============ A · 유리판 스택 ============ -->
    <div v-if="c === 'a'" class="relative mx-auto aspect-[560/480] w-full max-w-[560px]">
      <div class="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_55%,rgba(59,114,255,.55),rgba(59,114,255,0)_65%)] blur-2xl [animation:l-pulse_6s_ease-in-out_infinite]" aria-hidden="true" />
      <!-- 데이터 흐름 선 -->
      <svg viewBox="0 0 560 480" class="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M120 96 V384" stroke="rgba(255,255,255,.14)" stroke-width="1" fill="none" />
        <path d="M120 96 V384" stroke="#6592ff" stroke-width="1.5" stroke-dasharray="3 13" fill="none" class="[animation:l-dash_1.4s_linear_infinite]" />
      </svg>
      <div
        v-for="(s, i) in f" :key="s.label"
        class="l-rise absolute left-[6%] flex w-[52%] items-center gap-3 rounded-[16px] border px-4 py-3.5 backdrop-blur-md"
        :class="i === 1 ? 'border-[#6592ff]/60 bg-[linear-gradient(135deg,rgba(51,105,231,.55),rgba(51,105,231,.18))] shadow-[0_0_0_6px_rgba(59,114,255,.10),0_20px_40px_-12px_rgba(20,60,200,.6)]' : 'border-white/[.14] bg-white/[.06]'"
        :style="{ top: `${12 + i * 30}%`, animationDelay: `${i * 120}ms`, marginLeft: `${i * 4}%` }"
      >
        <span class="grid size-9 shrink-0 place-items-center rounded-[10px]" :class="i === 1 ? 'bg-white text-[#1f4fd1]' : 'bg-white/10 text-white/80'"><UIcon :name="s.icon" class="size-5" /></span>
        <span class="min-w-0">
          <span class="block font-mono text-[11px] tracking-[.08em] text-white/50">0{{ i + 1 }} · {{ s.sub }}</span>
          <span class="block truncate text-[15px] font-bold text-white">{{ s.label }}</span>
        </span>
      </div>
      <!-- 문서 판 (앞) -->
      <div class="l-rise absolute right-[2%] top-[22%] w-[44%] rounded-[18px] border border-white/[.16] bg-[linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.04))] p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl [animation-delay:380ms]">
        <div class="flex items-center justify-between">
          <span class="text-[13px] font-bold text-white">{{ subject.doc.title }}</span>
          <UIcon name="i-tabler-file-description" class="size-4 text-white/50" />
        </div>
        <div class="mt-3 space-y-2.5">
          <div v-for="r in subject.doc.rows" :key="r" class="flex items-center justify-between gap-2">
            <span class="text-[11px] text-white/50">{{ r }}</span>
            <span class="h-1.5 w-1/2 rounded-full bg-white/15" />
          </div>
        </div>
        <div class="mt-4 flex items-center gap-1.5 rounded-[8px] bg-[#3369e7]/30 px-2.5 py-1.5 text-[11px] font-bold text-[#cfdcff]">
          <span class="size-1.5 rounded-full bg-[#7aa2ff] [animation:l-pulse_2s_ease-in-out_infinite]" />{{ subject.doc.status }}
        </div>
      </div>
    </div>

    <!-- ============ B · 선 도식 + 장부 ============ -->
    <div v-else-if="c === 'b'" class="relative w-full">
      <ol class="grid grid-cols-3 border-t l-line-strong">
        <li v-for="(s, i) in f" :key="s.label" class="relative border-r pr-3 pt-4 l-line last:border-r-0" :class="i > 0 && 'pl-4'">
          <span class="l-num block text-[12px] font-semibold l-ink-3">0{{ i + 1 }}</span>
          <span class="mt-6 flex items-center gap-2">
            <UIcon :name="s.icon" class="size-5" :class="i === 1 ? 'l-accent' : 'l-ink-3'" />
            <span class="text-[15px] font-semibold tracking-[-0.02em]" :class="i === 1 ? 'l-accent' : 'l-ink'">{{ s.label }}</span>
          </span>
          <span class="mt-1 block text-[13px] l-ink-3">{{ s.sub }}</span>
          <span v-if="i === 1" class="absolute -top-px left-0 h-[2px] w-full bg-[var(--l-accent)]" />
        </li>
      </ol>
      <div class="mt-8 border l-line-strong bg-[var(--l-surface)]" :class="compact ? '' : 'rounded-[var(--l-r-lg)]'">
        <div class="flex items-center justify-between border-b px-5 py-3.5 l-line">
          <span class="text-[14px] font-semibold l-ink">{{ subject.doc.title }}</span>
          <span class="inline-flex items-center gap-1.5 text-[12px] font-semibold l-accent"><span class="size-1.5 rounded-full bg-[var(--l-accent)]" />{{ subject.doc.status }}</span>
        </div>
        <dl class="divide-y l-line [&>*]:border-[var(--l-line)]">
          <div v-for="(r, i) in subject.doc.rows" :key="r" class="grid grid-cols-[120px_1fr] items-center px-5 py-3">
            <dt class="text-[13px] l-ink-3">{{ r }}</dt>
            <dd class="flex gap-[3px]" aria-hidden="true">
              <span v-for="n in 20" :key="n" class="h-2.5 flex-1 rounded-[1px]" :class="n <= (14 - i * 3) ? 'bg-[var(--l-ink)] opacity-80' : 'bg-[var(--l-line)]'" />
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- ============ C · 떠 있는 프로스트 카드 ============ -->
    <div v-else class="relative mx-auto aspect-[560/460] w-full max-w-[560px]">
      <div class="absolute left-[10%] top-[12%] h-[70%] w-[80%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#9dbbff_0%,rgba(59,114,255,.55)_35%,rgba(59,114,255,0)_70%)] opacity-70 blur-3xl dark:opacity-60" aria-hidden="true" />
      <svg viewBox="0 0 560 460" class="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M110 120 C 180 120, 200 220, 280 230 S 400 340, 450 350" fill="none" stroke="var(--l-accent)" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="2 8" stroke-linecap="round" class="[animation:l-dash_2s_linear_infinite]" />
      </svg>
      <!-- 출발 -->
      <div class="l-card l-rise absolute left-[2%] top-[10%] flex items-center gap-3 px-4 py-3 [animation:l-float_7s_ease-in-out_infinite]">
        <span class="grid size-10 place-items-center rounded-[12px] bg-[var(--l-accent-soft)] l-accent"><UIcon :name="f[0]!.icon" class="size-5" /></span>
        <span><span class="block text-[12px] l-ink-3">{{ f[0]!.sub }}</span><span class="block text-[15px] font-bold l-ink">{{ f[0]!.label }}</span></span>
      </div>
      <!-- 가운데 문서 -->
      <div class="l-card l-rise absolute left-1/2 top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2 p-5 [animation-delay:150ms]">
        <div class="flex items-center gap-2">
          <span class="grid size-8 place-items-center rounded-full bg-[var(--l-accent)] text-white"><UIcon :name="f[1]!.icon" class="size-4" /></span>
          <span class="text-[14px] font-bold l-ink">{{ subject.doc.title }}</span>
        </div>
        <div class="mt-4 space-y-2.5">
          <div v-for="(r, i) in subject.doc.rows" :key="r" class="flex items-center justify-between gap-3">
            <span class="text-[12px] l-ink-3">{{ r }}</span>
            <span class="h-2 rounded-full bg-[var(--l-accent)] opacity-25" :style="{ width: `${56 - i * 10}%` }" />
          </div>
        </div>
        <div class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--l-accent-soft)] px-3 py-1 text-[12px] font-bold l-accent">
          <UIcon name="i-tabler-circle-check-filled" class="size-3.5" />{{ subject.doc.status }}
        </div>
      </div>
      <!-- 도착 -->
      <div class="l-card l-rise absolute bottom-[8%] right-[2%] flex items-center gap-3 px-4 py-3 [animation:l-float_8s_ease-in-out_infinite_1s]">
        <span class="grid size-10 place-items-center rounded-[12px] bg-[var(--l-accent-soft)] l-accent"><UIcon :name="f[2]!.icon" class="size-5" /></span>
        <span><span class="block text-[12px] l-ink-3">{{ f[2]!.sub }}</span><span class="block text-[15px] font-bold l-ink">{{ f[2]!.label }}</span></span>
      </div>
    </div>
  </figure>
</template>
