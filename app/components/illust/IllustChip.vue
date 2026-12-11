<script setup lang="ts">
/** 떠 있는 상태 칩 — primary(완료·승인·핵심 동작) · default(흰 카드) · soft(옅은 브랜드) */
withDefaults(defineProps<{ label: string, icon?: string, tone?: 'primary' | 'default' | 'soft', size?: 'sm' | 'md' | 'lg' }>(), { tone: 'primary', size: 'md' })
</script>

<template>
  <span
    class="illust-float inline-flex items-center gap-[0.4em] rounded-full font-bold whitespace-nowrap"
    :class="[
      tone === 'primary' ? 'bg-primary text-inverted' : tone === 'soft' ? 'bg-accent-soft text-accent ring-1 ring-accent-line' : 'bg-default text-highlighted ring-1 ring-default',
      size === 'sm' ? 'px-[0.7em] py-[0.3em] text-[0.6875em]' : size === 'lg' ? 'px-[1.1em] py-[0.55em] text-[1em]' : 'px-[0.85em] py-[0.4em] text-[0.8125em]'
    ]"
  >
    <UIcon v-if="icon" :name="icon" class="size-[1.15em] shrink-0" />{{ label }}
  </span>
</template>
