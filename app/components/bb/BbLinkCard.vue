<script setup lang="ts">
/**
 * 이동 카드(공통) — 카드 전체가 링크, 오른쪽 위 ↗(hover 시 위·오른쪽 4px, 테두리 진하게).
 * current: 지금 보고 있는 항목 — 회색 면 + '현재 보고 있는 API' 라벨, 링크 없음.
 * Figma: Bb/LinkCard — state=default|hover|current
 */
defineProps<{ to?: string, icon: string, title: string, desc?: string, current?: boolean }>()
</script>

<template>
  <div v-if="current" class="flex h-full min-h-[132px] flex-col rounded-2xl bg-muted p-6" data-component="BbLinkCard" aria-current="page">
    <div class="flex items-center gap-2">
      <UIcon :name="icon" class="size-6 text-muted" />
      <UBadge label="현재 보고 있는 API" color="neutral" variant="subtle" size="sm" />
    </div>
    <h3 class="type-title mt-4 text-toned">{{ title }}</h3>
    <p v-if="desc" class="type-small mt-1 line-clamp-2 text-muted">{{ desc }}</p>
  </div>
  <NuxtLink v-else :to="to" class="group relative flex h-full min-h-[132px] flex-col rounded-2xl bg-default p-6 ring ring-default transition-shadow hover:ring-accented" data-component="BbLinkCard">
    <UIcon :name="icon" class="size-6 text-accent" />
    <h3 class="type-title mt-4 pr-6 text-highlighted">{{ title }}</h3>
    <p v-if="desc" class="type-small mt-1 line-clamp-2 text-toned">{{ desc }}</p>
    <UIcon name="i-tabler-arrow-up-right" class="absolute top-6 right-6 size-5 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-highlighted" aria-hidden="true" />
  </NuxtLink>
</template>
