<script setup lang="ts">
/** Hero · 이 API로 하는 일 — PageHero 가로형(≥1024 2열 글·이미지, 미만 1열 글→버튼→이미지 16:10). breadcrumb 없음. */
import type { ProductPage } from '~/data/products/types'
const props = defineProps<{ data: ProductPage['hero'], slug?: string }>()
const il = computed(() => props.slug ? productIllust(props.slug, { at: 'hero' }) : null)
</script>

<template>
  <section aria-labelledby="p-hero-title" data-section="product-hero" class="bg-default">
    <div class="bb-container grid items-center gap-10 pt-12 pb-10 lg:grid-cols-2 lg:gap-8 lg:pt-20 lg:pb-16">
      <div>
        <UBadge v-if="data.badge" color="neutral" variant="soft" size="lg" class="whitespace-nowrap rounded-full bg-muted pl-1.5 text-default">
          <template #leading>
            <span v-if="data.badge.logo === 'nts'" class="grid size-6 place-items-center rounded-full bg-default text-[10px] font-bold text-accent ring ring-default" aria-label="국세청 로고">국세청</span>
          </template>
          {{ data.badge.label }}
        </UBadge>
        <p v-else-if="data.eyebrow" class="type-eyebrow text-accent">{{ data.eyebrow }}</p>
        <h1 id="p-hero-title" class="type-display mt-5 text-highlighted">{{ data.title }}</h1>
        <p class="type-lead mt-5 max-w-[540px] text-toned">{{ data.description }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <UButton :to="data.primary.to" :label="data.primary.label" size="xl" />
          <UButton :to="data.secondary.to" :target="data.secondary.external ? '_blank' : undefined" :label="data.secondary.label" trailing-icon="i-lucide-arrow-right" size="xl" color="secondary" />
        </div>
      </div>
      <BbImageBox :caption="data.image.caption" :ref-id="data.image.ref" :icon="data.image.icon" class="rounded-2xl">
        <template v-if="il" #default><component :is="il.comp" v-bind="il.props" /></template>
      </BbImageBox>
    </div>
  </section>
</template>
