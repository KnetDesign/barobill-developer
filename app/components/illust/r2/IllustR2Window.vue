<script setup lang="ts">
/** 레퍼런스 2 흰 창 — 머리(파란 아이콘 + 굵은 제목 + 오른쪽 옅은 알약) · 뒤에 옅은 판 한 장(선택). */
withDefaults(defineProps<{ title?: string, icon?: string, tag?: string, tagTone?: 'muted' | 'accent', plate?: boolean, head?: boolean }>(), { icon: 'i-tabler-menu-2', tagTone: 'muted', plate: false, head: true })
</script>

<template>
  <div class="relative">
    <div v-if="plate" class="absolute inset-x-[4%] -top-[0.6em] h-[3em] rounded-[1.1em] bg-[#e3ebfd]" />
    <div class="r2-shadow relative overflow-hidden rounded-[1.1em] bg-white">
      <div v-if="head && title" class="flex items-center gap-[0.55em] border-b border-[#eef1f7] px-[1em] py-[0.8em]">
        <span class="r2-blue grid size-[1.6em] shrink-0 place-items-center rounded-[0.45em] text-white"><UIcon :name="icon" class="size-[1em]" /></span>
        <span class="text-[0.8125em] font-bold whitespace-nowrap text-[#1b2333]">{{ title }}</span>
        <span v-if="tag" class="ml-auto text-[0.625em] font-bold" :class="tagTone === 'accent' ? 'text-primary' : 'text-[#9aa6bd]'">{{ tag }}</span>
        <span v-else class="ml-auto flex gap-[0.25em]"><i v-for="n in 3" :key="n" class="block size-[0.32em] rounded-full bg-[#dbe2f0]" /></span>
      </div>
      <slot />
    </div>
  </div>
</template>
