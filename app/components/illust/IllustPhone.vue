<script setup lang="ts">
/** 받은 메시지 카드(문자 · 알림톡 · 브랜드톡) — 발신자 머리 + 말풍선. 카카오 로고·브랜드색은 쓰지 않는다(무채색 + Primary) */
withDefaults(defineProps<{ kind?: string, sender: string, title?: string, text: string, button?: string, image?: boolean, time?: string }>(), { kind: '문자', time: '오전 10:00' })
</script>

<template>
  <div class="rounded-[1.25em] bg-default p-[0.5em] ring-1 ring-default">
    <div class="rounded-[0.875em] bg-muted p-[0.875em]">
      <div class="flex items-center gap-[0.5em]">
        <span class="grid size-[1.8em] place-items-center rounded-full bg-default text-accent ring-1 ring-default"><UIcon name="i-tabler-building-store" class="size-[1em]" /></span>
        <div class="min-w-0"><p class="text-[0.6875em] font-bold text-highlighted">{{ sender }}</p><p class="text-[0.5625em] text-muted">{{ kind }}</p></div>
      </div>
      <div class="mt-[0.75em] overflow-hidden rounded-[0.75em] bg-default ring-1 ring-default">
        <div v-if="image" class="grid h-[4.5em] place-items-center bg-accent-soft text-accent"><UIcon name="i-tabler-gift" class="size-[1.8em]" /></div>
        <div class="p-[0.8em]">
          <p v-if="title" class="text-[0.75em] font-bold text-highlighted">{{ title }}</p>
          <p class="text-[0.6875em] leading-[1.55] whitespace-pre-line text-default" :class="title && 'mt-[0.35em]'">{{ text }}</p>
          <span v-if="button" class="mt-[0.7em] block rounded-[0.45em] bg-muted py-[0.45em] text-center text-[0.625em] font-semibold text-highlighted">{{ button }}</span>
        </div>
      </div>
      <p class="mt-[0.4em] text-right text-[0.5em] text-dimmed">{{ time }}</p>
    </div>
  </div>
</template>
