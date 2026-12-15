<script setup lang="ts">
/** 기능 섹션 하단 안내 띠 + 링크(328 시안: 옅은 secondary 10% 면 · r10 · 14px primary 글자 + Link lg) */
defineProps<{ text: string, icon?: string, link?: { label: string, to: string, external?: boolean } }>()
</script>

<template>
  <p class="flex items-center gap-2 rounded-[10px] bg-primary/10 px-5 py-[15px] text-[14px] leading-5 text-accent" data-component="BbFeatureNote">
    <UIcon v-if="icon" :name="icon" class="size-4 shrink-0" />{{ text }}<slot />
  </p>
  <UButton v-if="link" :to="link.to" :target="link.external ? '_blank' : undefined" :label="link.label" trailing-icon="i-lucide-arrow-right" variant="link" size="lg" class="px-0" />
</template>
