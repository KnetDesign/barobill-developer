<script setup lang="ts">
/** 기관·서비스 표식 — nts=국세청(공식 파일 전까지 IllustSeal 대체) · barobill=바로빌(Primary 사각) · hometax=홈택스(글자 타일, 로고 허가 전) · bell/기타=아이콘 */
defineProps<{ mark: string }>()
</script>

<template>
  <span v-if="mark === 'nts'" class="grid aspect-square place-items-center rounded-full bg-default ring-1 ring-default"><IllustSeal faint class="size-[90%] text-[0.4em]" /></span>
  <span v-else-if="mark === 'barobill'" class="grid aspect-square place-items-center rounded-[0.5em] bg-primary text-white"><UIcon name="i-tabler-code" class="size-[55%]" /></span>
  <span v-else-if="mark === 'hometax'" class="grid aspect-square place-items-center rounded-[0.5em] bg-default text-[0.45em] font-extrabold text-sky-600 ring-1 ring-default">홈택스</span>
  <span v-else class="grid aspect-square place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="mark.startsWith('i-') ? mark : 'i-tabler-bell'" class="size-[55%]" /></span>
</template>
