<script setup lang="ts">
/**
 * 고객 로고 띠 + 01 숫자 띠 — 두 섹션을 구분선 없이 한 덩어리로(와이어프레임: 로고 문구가 숫자의 제목 역할).
 * 로고: ≥640 5개 한 줄, <640 3+2 가운데. 숫자: ≥768 상자 하나를 세로선으로 3칸, <768 1열·가로선. 각주는 상자 아래 가운데(간격 16).
 */
import type { ProductPage } from '~/data/products/types'
defineProps<{ logos?: ProductPage['logos'], stats?: ProductPage['stats'] }>()
</script>

<template>
  <section class="bg-default pb-16 md:pb-24 lg:pb-30" aria-labelledby="p-proof-title" data-section="product-proof">
    <div class="bb-container">
      <template v-if="logos">
        <p id="p-proof-title" class="type-title text-center text-highlighted">
          {{ logos.title }}<ConfirmTag v-if="logos.review" :label="logos.review" />
        </p>
        <ul class="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-x-4 gap-y-4 sm:flex-nowrap sm:gap-6" aria-label="이용 고객사">
          <li
            v-for="(l, i) in logos.items"
            :key="i"
            class="flex h-12 basis-[calc((100%-2rem)/3)] items-center justify-center rounded-lg border border-dashed border-accented text-[13px] font-semibold text-dimmed sm:flex-1 sm:basis-0"
          >
            {{ l }}
          </li>
        </ul>
      </template>
      <template v-if="stats">
        <dl class="mt-12 grid rounded-2xl bg-muted md:grid-cols-3 lg:mt-16">
          <div
            v-for="(s, i) in stats.items"
            :key="s.label"
            class="px-6 py-8 text-center md:px-8 lg:py-10"
            :class="i > 0 && 'max-md:border-t md:border-l border-default'"
          >
            <dt class="type-small font-semibold text-accent">{{ s.label }}</dt>
            <dd class="type-h2 lg:type-h1 mt-3 text-highlighted">
              {{ s.value }}<span v-if="s.mark" class="ml-0.5 align-super text-[18px] text-dimmed">{{ s.mark }}</span>
            </dd>
            <dd class="type-body mt-2 text-toned">{{ s.desc }}<ConfirmTag v-if="s.review" :label="s.review" /></dd>
          </div>
        </dl>
        <p v-if="stats.footnote" class="type-caption mt-4 text-center text-dimmed">{{ stats.footnote }}</p>
      </template>
    </div>
  </section>
</template>
