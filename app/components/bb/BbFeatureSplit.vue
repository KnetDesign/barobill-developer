<script setup lang="ts">
/**
 * 7:5 기능 섹션 — 왼쪽 시각 패널(7열) + 오른쪽 머리말·아코디언(5열).
 * 와이어프레임 02-1 · 02-2 · 02-3 A판 공통 골격.
 * <768: 머리말 → 아코디언 → 패널 → 하단(slot footer) 순서로 보이게(order) — DOM 순서는 유지.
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
</script>

<template>
  <div data-component="BbFeatureSplit" class="grid gap-10 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-8 lg:gap-y-0">
    <div class="order-2 lg:order-none lg:col-span-7 lg:row-span-4 lg:row-start-1" data-slot="visual">
      <slot name="visual" />
    </div>
    <div class="order-1 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-2" data-slot="content">
      <BbSectionHeader :id="id ? `${id}-title` : undefined" :eyebrow="eyebrow" :title="title" :lead="lead" :tone="tone" />
      <UAccordion
        :items="items"
        :default-value="'0'"
        class="mt-8"
        :ui="{
          item: inverse ? 'border-b border-white/15 last:border-b-0' : 'border-b border-default last:border-b-0',
          trigger: 'py-5',
          label: inverse ? 'text-white' : '',
          trailingIcon: inverse ? 'text-neutral-400' : 'text-muted',
          body: inverse ? 'text-neutral-300 pb-5' : 'pb-5'
        }"
      >
        <template #body="{ item }">
          {{ item.content }}<ConfirmTag v-if="item.review" :label="item.review" />
        </template>
      </UAccordion>
    </div>
    <div v-if="$slots.footer" class="order-3 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-3 lg:mt-6" data-slot="footer">
      <slot name="footer" />
    </div>
  </div>
</template>
