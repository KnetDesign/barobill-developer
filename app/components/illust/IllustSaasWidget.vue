<script setup lang="ts">
/** 바로빌 API 위젯 카드(REF-191) — 아이콘 → 라벨 → 설명, 구분선 아래 footer 'BAROBILL API' */
defineProps<{ w: { icon: string, title: string, desc: string } }>()
</script>

<template>
  <span class="flex flex-col rounded-[0.7em] bg-default p-[0.55em] ring-1 ring-default">
    <span class="grid size-[1.6em] place-items-center rounded-[0.4em] bg-accent-soft text-accent"><UIcon :name="w.icon" class="size-[1em]" /></span>
    <b class="mt-[0.45em] text-[0.5625em] font-bold whitespace-nowrap text-highlighted">{{ w.title }}</b>
    <span class="text-[0.5em] whitespace-nowrap text-muted">{{ w.desc }}</span>
    <span class="mt-auto flex items-center gap-[0.25em] border-t border-default pt-[0.35em] text-[0.4375em] font-bold tracking-[0.04em] text-toned"><UIcon name="i-tabler-code" class="size-[1.1em] text-primary" />BAROBILL API</span>
  </span>
</template>
