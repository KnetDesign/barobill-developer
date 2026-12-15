<script setup lang="ts">
/**
 * 기능 섹션(01·02·03) — Figma 「00 메인」 첫 번째 시안(328) 기준: 그래픽 패널 627 + 간격 80 + 글 열 509 (1216 안).
 * visualSide: left(01·03) | right(02). 글 열 = 머리말(라벨 18 · 제목 40/52 · 리드 18/28) → 아코디언(위 70) → footer(위 24).
 * 글 열은 위쪽 정렬 — 아코디언을 열고 닫아도 라벨·제목·설명이 움직이지 않는다.
 * <1024: 머리말 → 아코디언 → 패널 → footer 순서.
 * 탭형 연동(2026-12-15 UX 검토): 열린 항목 번호를 visual 슬롯에 `active`로 넘겨 그래픽이 그 항목을 강조한다.
 * 모두 닫으면 마지막 항목을 유지. 열린 항목은 제목 accent + 왼쪽 2px primary 선. 아이콘은 셰브런 하나.
 */
import type { AccordionItem } from '@nuxt/ui'

const props = withDefaults(defineProps<{
  id?: string
  eyebrow: string
  title: string[]
  lead: string
  items: (AccordionItem & { review?: string })[]
  visualSide?: 'left' | 'right'
}>(), { visualSide: 'left' })

const open = ref<string | undefined>('0')
const active = ref(0)
watch(open, (v) => { if (v != null && v !== '') active.value = Number(v) })
const accItems = computed(() => props.items.map(({ icon: _icon, ...it }) => it))
const right = computed(() => props.visualSide === 'right')
</script>

<template>
  <div data-component="BbFeatureSplit" class="grid gap-10 lg:h-[640px] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-0" :class="right ? 'lg:grid-cols-[minmax(0,509fr)_minmax(0,627fr)]' : 'lg:grid-cols-[minmax(0,627fr)_minmax(0,509fr)]'">
    <div class="order-2 lg:order-none lg:row-span-2 lg:row-start-1" :class="right ? 'lg:col-start-2' : 'lg:col-start-1'" data-slot="visual">
      <slot name="visual" :active="active" />
    </div>
    <div class="order-1 lg:order-none lg:row-start-1" :class="right ? 'lg:col-start-1' : 'lg:col-start-2'" data-slot="content">
      <header>
        <p class="text-[16px] font-bold leading-6 text-accent lg:text-[18px] lg:leading-7">{{ eyebrow }}</p>
        <h2 :id="id ? `${id}-title` : undefined" class="mt-3 text-[30px] font-bold leading-[40px] tracking-[-0.02em] text-highlighted lg:text-[40px] lg:leading-[52px]">
          <template v-for="(line, i) in title" :key="i">{{ line }}<br v-if="i < title.length - 1"></template>
        </h2>
        <p class="mt-4 text-[16px] font-medium leading-[26px] text-toned lg:text-[18px] lg:leading-7">{{ lead }}</p>
      </header>
      <UAccordion
        v-model="open"
        :items="accItems"
        class="mt-10 lg:mt-[70px]"
        :ui="{
          item: 'relative border-b border-default last:border-b before:absolute before:inset-y-0 before:-left-4 before:w-0.5 before:rounded-full before:bg-primary before:opacity-0 before:transition-opacity before:duration-300 data-[state=open]:before:opacity-100',
          trigger: 'py-5 text-[18px]/[28px] font-bold',
          label: 'text-highlighted transition-colors duration-300 group-data-[state=open]:text-accent',
          trailingIcon: 'size-5 text-muted',
          body: 'pt-0 pb-6 text-[16px]/[24px] text-toned'
        }"
      >
        <template #body="{ item }">
          {{ item.content }}<ConfirmTag v-if="item.review" :label="item.review" />
        </template>
      </UAccordion>
    </div>
    <div v-if="$slots.footer" class="order-3 flex flex-wrap items-center gap-x-[17px] gap-y-3 xl:flex-nowrap lg:order-none lg:row-start-2 lg:mt-6 lg:self-start" :class="right ? 'lg:col-start-1' : 'lg:col-start-2'" data-slot="footer">
      <slot name="footer" />
    </div>
  </div>
</template>
