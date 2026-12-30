<script setup lang="ts">
/**
 * 아이콘 카드(공통) — 아이콘 → (라벨) → 제목 → 설명. 주요 기능 · 이런 상황 · 도입 대상 카드에 쓴다.
 * surface: 카드 면(섹션이 흰 면이면 muted, 연한 면이면 default). 테두리·그림자 없음(토스 레퍼런스).
 * Figma: Bb/IconCard — surface=muted|default · iconTone=soft|plain
 */
withDefaults(defineProps<{ icon: string, title: string, desc?: string, label?: string, surface?: 'muted' | 'default', iconTone?: 'soft' | 'plain', as?: string }>(), { surface: 'muted', iconTone: 'plain', as: 'li' })
</script>

<template>
  <component :is="as" class="rounded-2xl p-6 lg:p-8" :class="surface === 'muted' ? 'bg-muted' : 'bg-default'" data-component="BbIconCard">
    <span class="grid size-12 place-items-center rounded-xl text-accent" :class="iconTone === 'soft' ? 'bg-accent-soft' : surface === 'muted' ? 'bg-default' : 'bg-muted'">
      <UIcon :name="icon" class="size-6" />
    </span>
    <p v-if="label" class="type-small mt-6 font-semibold text-accent">{{ label }}</p>
    <h3 class="type-title text-highlighted" :class="label ? 'mt-2' : 'mt-6'">{{ title }}</h3>
    <p v-if="desc" class="type-body mt-2 text-toned">{{ desc }}</p>
    <slot />
  </component>
</template>
