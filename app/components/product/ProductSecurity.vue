<script setup lang="ts">
/**
 * 03-2 연동 · 보안(전 상품 공통 블록) · DARK — A안 3열 벤토.
 * ≥1024: [카드1 | 카드2(넓음, 이미지 왼쪽)] / [카드3(넓음, 이미지 오른쪽) | 카드4] · 넓은 카드 이미지는 높이를 채움
 * 640~1023: 2열 같은 크기 · <640: 1열 · 쌓이면 이미지 16:9(카드2 이미지 위, 카드3 이미지 아래)
 */
import type { ProductPage } from '~/data/products/types'
defineProps<{ data: NonNullable<ProductPage['security']> }>()
const secIl = (ref?: string) => productIllust('', { at: 'security', ref })
</script>

<template>
  <section class="bb-section bg-brand-surface bg-linear-to-b from-brand-surface to-brand-surface-deep bb-surface-dark" aria-labelledby="p032-title" data-section="product-security">
    <div class="bb-container">
      <BbSectionHeader id="p032-title" :eyebrow="data.eyebrow" :title="data.title" :lead="data.lead" layout="center">
        <p v-if="data.review" class="mt-3"><ConfirmTag :label="data.review" /></p>
      </BbSectionHeader>
      <ul class="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        <li
          v-for="c in data.cards"
          :key="c.title"
          class="flex flex-col overflow-hidden rounded-2xl bg-brand-surface-raised"
          :class="c.wide && 'lg:col-span-2 lg:grid lg:grid-cols-2'"
          data-component="ProductSecurityCard"
        >
          <BbImageBox
            v-if="c.image"
            :caption="c.image.caption"
            :ref-id="c.image.ref"
            :icon="c.image.icon"
            tone="inverse"
           
            ratio="aspect-video lg:aspect-auto"
            class="rounded-none lg:h-full"
            :class="c.wide === 'image-right' ? 'order-last' : 'order-first'"
          >
            <template v-if="secIl(c.image.ref)" #default><component :is="secIl(c.image.ref)!.comp" v-bind="secIl(c.image.ref)!.props" /></template>
          </BbImageBox>
          <div class="flex flex-1 flex-col p-6 lg:p-8">
            <span class="grid size-11 place-items-center rounded-xl bg-accented text-accent">
              <UIcon :name="c.icon" class="size-6" />
            </span>
            <h3 class="type-title mt-6 text-highlighted">{{ c.title }}</h3>
            <p class="type-body mt-2 text-toned">{{ c.desc }}</p>
            <ul v-if="c.chips" class="mt-5 flex flex-wrap gap-2">
              <li v-for="chip in c.chips" :key="chip">
                <UBadge :label="chip" color="neutral" variant="outline" size="md" />
              </li>
            </ul>
            <ul v-if="c.list" class="mt-5 space-y-2">
              <li v-for="item in c.list" :key="item" class="type-small flex gap-2 text-default">
                <UIcon name="i-tabler-check" class="mt-0.5 size-4 shrink-0 text-accent" />{{ item }}
              </li>
            </ul>
            <div v-if="c.link" class="mt-auto pt-6">
              <UButton :to="c.link.to" :target="c.link.external ? '_blank' : undefined" :label="c.link.label" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="px-0" />
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
