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
  layout?: 'stack' | 'center' | 'split'
  tone?: 'default' | 'inverse'
  size?: 'h2' | 'h1'
  as?: 'h1' | 'h2'
  id?: string
}>(), { layout: 'stack', tone: 'default', size: 'h2', as: 'h2' })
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
      <p v-if="eyebrow" class="type-eyebrow text-accent">{{ eyebrow }}</p>
      <component
        :is="as"
        :id="id"
        :class="[size === 'h1' ? 'type-h1' : 'type-h2', 'text-highlighted', eyebrow && 'mt-3']"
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
        layout === 'split' ? 'xl:col-span-5 xl:col-start-8' : 'mt-4',
        layout === 'center' && 'mx-auto max-w-2xl'
      ]"
    >
      {{ lead }}
    </p>
    <slot />
  </header>
</template>
