<script setup lang="ts">
/**
 * 7:5 기능 섹션 — 왼쪽 시각 패널(7열) + 오른쪽 머리말·아코디언(5열).
 * 와이어프레임 02-1 · 02-2 · 02-3 A판 공통 골격.
 * 오른쪽 열은 위쪽 정렬(패널 상단과 맞춤) — 아코디언을 열고 닫아도 라벨·제목·설명이 움직이지 않는다.
 * <768: 머리말 → 아코디언 → 패널 → 하단(slot footer) 순서로 보이게(order) — DOM 순서는 유지.
 * 탭형 연동(2026-12-15 UX 검토): 열린 항목 번호를 visual 슬롯에 `active`로 넘겨 그래픽이 그 항목을 강조한다.
 * 모두 닫으면 마지막 항목을 유지. 열린 항목은 제목 accent + 왼쪽 2px primary 선. 아이콘은 셰브런 하나로 통일(항목 아이콘은 그래픽에서만).
 */
import type { AccordionItem } from '@nuxt/ui'

const props = withDefaults(defineProps<{
  id?: string
  eyebrow: string
  title: string[]
  lead: string
  items: (AccordionItem & { review?: string })[]
  tone?: 'default' | 'inverse'
}>(), { tone: 'default' })

const inverse = computed(() => props.tone === 'inverse')
const open = ref<string | undefined>('0')
const active = ref(0)
watch(open, (v) => { if (v != null && v !== '') active.value = Number(v) })
const accItems = computed(() => props.items.map(({ icon: _icon, ...it }) => it))
</script>

<template>
  <div data-component="BbFeatureSplit" class="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr] lg:gap-x-8 lg:gap-y-0">
    <div class="order-2 lg:order-none lg:col-span-7 lg:row-span-3 lg:row-start-1" data-slot="visual">
      <slot name="visual" :active="active" />
    </div>
    <div class="order-1 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-1" data-slot="content">
      <BbSectionHeader :id="id ? `${id}-title` : undefined" :eyebrow="eyebrow" :title="title" :lead="lead" :tone="tone" />
      <UAccordion
        v-model="open"
        :items="accItems"
        class="mt-8"
        :ui="{
          item: 'relative border-b border-default last:border-b-0 before:absolute before:inset-y-0 before:-left-4 before:w-0.5 before:rounded-full before:bg-primary before:opacity-0 before:transition-opacity before:duration-300 data-[state=open]:before:opacity-100',
          trigger: 'py-5',
          label: 'transition-colors duration-300 group-data-[state=open]:text-accent',
          trailingIcon: 'text-muted',
          body: 'pb-5'
        }"
      >
        <template #body="{ item }">
          {{ item.content }}<ConfirmTag v-if="item.review" :label="item.review" />
        </template>
      </UAccordion>
    </div>
    <div v-if="$slots.footer" class="order-3 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:mt-6" data-slot="footer">
      <slot name="footer" />
    </div>
  </div>
</template>
