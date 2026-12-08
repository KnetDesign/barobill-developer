<script setup lang="ts">
/** Graphic Kit · 노드 — 파란 사각 아이콘 + 제목 + 보조 한 줄 (확정 메인 01 도식) */
defineProps<{ title: string; sub?: string; icon?: string; primary?: boolean; small?: boolean }>()
</script>

<template>
  <div class="g-node" :class="[primary && 'g-node-primary', small && '!gap-2.5 !px-3 !py-2.5']">
    <span class="g-icon" :class="small && '!size-8'"><UIcon :name="icon ?? 'i-tabler-square-rounded'" :class="small ? 'size-4' : 'size-[18px]'" /></span>
    <span class="min-w-0">
      <span class="block truncate font-bold tracking-[-0.01em]" :class="small ? 'text-[13px]' : 'text-[14px]'">{{ title }}</span>
      <span v-if="sub" class="mt-0.5 block truncate text-[11px] opacity-60">{{ sub }}</span>
    </span>
  </div>
</template>
