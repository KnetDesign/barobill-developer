<script setup lang="ts">
/**
 * 05 함께 활용하는 API — 발행 전 · 발행 · 발행 후 3단 흐름(≥1024 3열, 미만 1열).
 * 함께 쓰는 상품: 흰 카드 + ↗(카드 전체 링크, hover 테두리·↗ 4px 이동) · 이 상품: 회색 면 + '현재 보고 있는 API'.
 */
import type { ProductPage } from '~/data/products/types'
defineProps<{ data: NonNullable<ProductPage['related']> }>()
</script>

<template>
  <section class="bb-section bg-default" aria-labelledby="p05-title" data-section="product-related">
    <div class="bb-container">
      <BbSectionHeader id="p05-title" :title="data.title" layout="center" />
      <ol class="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        <li v-for="(stage, si) in data.stages" :key="stage.label">
          <p class="flex items-center gap-2 type-small font-semibold text-muted">
            <span class="grid size-6 place-items-center rounded-full bg-elevated text-[12px] text-toned">{{ si + 1 }}</span>{{ stage.label }}
          </p>
          <ul class="mt-4 grid gap-3">
            <li v-for="item in stage.items" :key="item.title">
              <BbLinkCard :to="item.to" :icon="item.icon" :title="item.title" :desc="item.desc" :current="item.current" />
            </li>
          </ul>
        </li>
      </ol>
    </div>
  </section>
</template>
