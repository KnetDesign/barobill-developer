<script setup lang="ts">
/** 업무 화면 창 — 창 점 + 주소(url) 또는 브랜드 머리띠(title). 안쪽은 슬롯. */
defineProps<{ url?: string, title?: string, icon?: string }>()
</script>

<template>
  <div class="illust-float flex flex-col overflow-hidden rounded-[0.875em] bg-default ring-1 ring-default">
    <div v-if="title" class="flex items-center gap-[0.5em] bg-primary px-[1em] py-[0.625em] text-inverted">
      <UIcon v-if="icon" :name="icon" class="size-[1.125em]" />
      <span class="text-[0.875em] font-bold">{{ title }}</span>
    </div>
    <div v-else class="flex items-center gap-[0.375em] border-b border-default px-[0.875em] py-[0.5em]">
      <i class="size-[0.5em] rounded-full bg-accented" /><i class="size-[0.5em] rounded-full bg-accented" /><i class="size-[0.5em] rounded-full bg-accented" />
      <span v-if="url" class="ml-[0.5em] truncate font-mono text-[0.625em] text-muted">{{ url }}</span>
    </div>
    <div class="relative min-h-0 flex-1"><slot /></div>
  </div>
</template>
