<script setup lang="ts">
/**
 * 섹션 머리말 — 눈썹 · 제목(H2) · 리드.
 * layout: stack(위아래) · center(가운데) · split(좌 제목 6열 / 우 리드 5열, 아래 정렬 — ≥1280에서만 분할)
 * tone: 호환용(무시) — 다크 면은 섹션의 bb-surface-dark 스코프가 색을 바꾼다
 * 글자 크기·굵기는 토큰(type-*)에서 온다.
 */
withDefaults(defineProps<{
  eyebrow?: string
  title: string | string[]
  lead?: string
  /** lead 맨 앞에서 accent 색으로 강조할 말(예: '바로빌은') */
  leadAccent?: string
  layout?: 'stack' | 'center' | 'split'
  tone?: 'default' | 'inverse'
  size?: 'h2' | 'h1'
  /** main: 메인 시안(328) 크기 — 눈썹 18/28 bold · 제목 40/52(lg). 기본값은 토큰 크기 그대로 */
  scale?: 'default' | 'main'
  as?: 'h1' | 'h2'
  id?: string
}>(), { layout: 'stack', tone: 'default', size: 'h2', as: 'h2', scale: 'default' })
</script>

<template>
  <header
    data-component="BbSectionHeader"
    :class="[
      layout === 'center' && 'mx-auto max-w-3xl text-center',
      layout === 'split' && 'grid gap-4 xl:grid-cols-12 xl:items-end xl:gap-8'
    ]"
  >
    <div :class="layout === 'split' && 'xl:col-span-6'">
      <p v-if="eyebrow" class="text-accent" :class="scale === 'main' ? 'text-[16px]/[24px] font-bold tracking-[-0.01em] lg:text-[18px]/[28px]' : 'type-eyebrow'">{{ eyebrow }}</p>
      <component
        :is="as"
        :id="id"
        :class="[scale === 'main' && size === 'h1' ? 'text-[30px]/[40px] font-bold tracking-[-0.6px] lg:text-[45.2px]/[62.4px]' : scale === 'main' ? 'text-[28px]/[38px] font-bold tracking-[-0.015em] lg:text-[40px]/[52px]' : size === 'h1' ? 'type-h1' : 'type-h2', 'text-highlighted', eyebrow && (scale === 'main' ? 'mt-2 lg:mt-3' : 'mt-3')]"
      >
        <template v-if="Array.isArray(title)">
          <template v-for="(line, i) in title" :key="i">{{ line }}<br v-if="i < title.length - 1"></template>
        </template>
        <template v-else>{{ title }}</template>
      </component>
    </div>
    <p
      v-if="lead"
      class="type-lead"
      :class="[
        'text-toned',
        layout === 'split' ? (scale === 'main' ? 'xl:col-span-4 xl:col-start-9 font-semibold' : 'xl:col-span-5 xl:col-start-8') : 'mt-4',
        layout === 'center' && 'mx-auto max-w-2xl'
      ]"
    >
      <template v-if="leadAccent && lead.startsWith(leadAccent)"><span class="text-accent">{{ leadAccent }}</span>{{ lead.slice(leadAccent.length) }}</template>
      <template v-else>{{ lead }}</template>
    </p>
    <slot />
  </header>
</template>
