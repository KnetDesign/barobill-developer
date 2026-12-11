<script setup lang="ts">
/** 업무 화면 창 — 메인 02-2 문서 창과 같은 형식: 창 점 3개 + 주소(url, 고정폭) 또는 화면 이름(title). 머리띠는 무채색. */
defineProps<{ url?: string, title?: string, icon?: string }>()
</script>

<template>
  <div class="flex flex-col overflow-hidden rounded-[0.875em] bg-default ring-1 ring-default">
    <div class="flex items-center gap-[0.375em] border-b border-default px-[1em] py-[0.625em]">
      <i class="size-[0.5em] rounded-full bg-accented" /><i class="size-[0.5em] rounded-full bg-accented" /><i class="size-[0.5em] rounded-full bg-accented" />
      <span v-if="url" class="ml-[0.5em] truncate font-mono text-[0.625em] text-muted">{{ url }}</span>
      <span v-else-if="title" class="ml-[0.5em] inline-flex items-center gap-[0.35em] text-[0.6875em] font-semibold text-toned">
        <UIcon v-if="icon" :name="icon" class="size-[1.2em] text-muted" />{{ title }}
      </span>
    </div>
    <div class="relative min-h-0 flex-1"><slot /></div>
  </div>
</template>
