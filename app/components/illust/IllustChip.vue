<script setup lang="ts">
/** 상태 칩 — primary(장면의 핵심 동작 1개만) · soft(옅은 브랜드) · default(흰 바탕 1px 선) */
withDefaults(defineProps<{ label: string, icon?: string, tone?: 'primary' | 'default' | 'soft', size?: 'sm' | 'md' | 'lg' }>(), { tone: 'primary', size: 'md' })
</script>

<template>
  <span
    class="inline-flex items-center gap-[0.35em] rounded-full font-semibold whitespace-nowrap"
    :class="[
      tone === 'primary' ? 'illust-float bg-primary text-inverted' : tone === 'soft' ? 'bg-accent-soft text-accent' : 'bg-default text-highlighted ring-1 ring-default',
      size === 'sm' ? 'px-[0.75em] py-[0.25em] text-[0.625em]' : size === 'lg' ? 'px-[1.1em] py-[0.5em] text-[0.875em]' : 'px-[0.85em] py-[0.35em] text-[0.75em]'
    ]"
  >
    <UIcon v-if="icon" :name="icon" class="size-[1.15em] shrink-0" />{{ label }}
  </span>
</template>
