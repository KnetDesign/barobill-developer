<script setup lang="ts">
/** 아코디언 — 화면설계서: 한 번에 하나, 기본 첫 항목 열림, button(aria-expanded), Enter·Space */
import type { LabConcept } from '~/data/lab/concepts'
defineProps<{ c: LabConcept; items: { t: string; d: string }[]; onDark?: boolean }>()
const open = ref(0)
const uid = useId()
</script>

<template>
  <div class="border-t" :class="onDark ? 'border-white/15' : 'l-line'">
    <div v-for="(it, i) in items" :key="it.t" class="border-b" :class="onDark ? 'border-white/15' : 'l-line'">
      <h3>
        <button
          :id="`${uid}-h${i}`" type="button" class="flex w-full items-center justify-between gap-6 py-5 text-left"
          :aria-expanded="open === i" :aria-controls="`${uid}-p${i}`" @click="open = open === i ? -1 : i"
        >
          <span class="text-[18px] font-bold leading-[28px] tracking-[-0.02em]" :class="onDark ? 'text-white' : 'l-ink'">{{ it.t }}</span>
          <UIcon name="i-tabler-chevron-down" class="size-5 shrink-0 transition duration-300" :class="[open === i && 'rotate-180', onDark ? 'text-white/60' : 'l-ink-3']" />
        </button>
      </h3>
      <div
        :id="`${uid}-p${i}`" role="region" :aria-labelledby="`${uid}-h${i}`"
        class="grid transition-[grid-template-rows] duration-300 ease-out" :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      >
        <div class="overflow-hidden">
          <p class="pb-5 text-[16px] leading-[24px] max-md:text-[14px] max-md:leading-[20px]" :class="onDark ? 'text-white/65' : 'l-ink-2'">{{ it.d }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
