<script setup lang="ts">
/**
 * 시작 절차(공통) — 메인 02-4 · 상품 상세 04가 같은 컴포넌트를 쓴다(와이어프레임: 메인을 고치면 상품도 같이).
 * 연한 면, 머리말 좌우 분할(오른쪽 서브·버튼), UStepper 3단계(정적: 진행 상태 없음).
 */
import { start } from '~/data/home'
import { type } from '~/ui.generated'
const props = withDefaults(defineProps<{ data?: typeof start }>(), { data: () => start })
const s = computed(() => props.data)
const items = computed(() => s.value.steps.map((st, i) => ({ ...st, value: i })))
</script>

<template>
  <section :id="s.id" class="bb-section bg-muted" :aria-labelledby="`${s.id}-title`" data-section="start" data-component="BbStartSection">
    <div class="bb-container">
      <div class="grid gap-6 xl:grid-cols-12 xl:items-end xl:gap-8">
        <BbSectionHeader :id="`${s.id}-title`" :eyebrow="s.eyebrow" :title="s.title" class="xl:col-span-6" />
        <div class="xl:col-span-5 xl:col-start-8">
          <p class="type-lead text-toned">{{ s.lead }}</p>
          <div class="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <UButton :to="s.primary.to" :label="s.primary.label" size="xl" class="justify-center max-sm:w-full" />
            <UButton :to="s.secondary.to" :label="s.secondary.label" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="max-sm:self-center" />
          </div>
        </div>
      </div>
      <div class="mt-12 rounded-2xl bg-default p-6 sm:p-10 lg:mt-16">
        <UStepper :items="items" :model-value="-1" :linear="false" class="w-full max-md:hidden" :ui="{ title: `${type.title} text-highlighted`, description: `${type.body} text-toned max-w-[320px] mx-auto`, trigger: 'size-12 bg-accent-soft text-accent ring-0', icon: 'size-6', separator: 'bg-accented h-0.5', wrapper: 'mt-4' }" />
        <UStepper :items="items" :model-value="-1" :linear="false" orientation="vertical" class="w-full md:hidden" :ui="{ title: `${type.title} text-highlighted`, description: `${type.body} text-toned`, trigger: 'size-10 bg-accent-soft text-accent ring-0', icon: 'size-5', separator: 'bg-accented w-0.5' }" />
      </div>
    </div>
  </section>
</template>
