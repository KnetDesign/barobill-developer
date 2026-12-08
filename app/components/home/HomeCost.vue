<script setup lang="ts">
import type { Concept } from '~/composables/useReview'
import content from '~/data/content/main.json'
defineProps<{ concept: Concept }>()

// 문구 원본: app/data/content/main.json (cost)
const c = content.cost
const accItems = c.accordion.map((x, i) => ({ ...x, value: String(i) }))
const acc = {
  root: 'border-t border-default',
  item: 'border-b border-default',
  trigger: 'py-5 text-[18px]/[28px] font-bold text-muted data-[state=open]:text-highlighted hover:text-highlighted',
  trailingIcon: 'size-5',
  body: 'pb-5 text-[14px]/[20px] text-toned md:text-[16px]/[24px]'
}
// 설문 결과: 숫자 없이 길이만 (비율 6:3:1) — 항목명은 JSON(reasons), 막대 길이는 그래픽 설정(순서로 매칭)
const reasonWidths = [100, 50, 17]
const reasons = c.reasons.map((t, i) => ({ r: i + 1, t, w: reasonWidths[i] ?? 0 }))
</script>

<template>
  <section id="m02-3" class="bb-section scroll-mt-16 bg-default" aria-labelledby="m02-3-title">
    <div class="bb-container">
      <div v-if="concept === 'a'" class="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div class="order-2 lg:order-1 lg:col-span-7">
          <div class="relative grid place-items-center overflow-hidden rounded-xl bg-accent-soft p-6 sm:p-12 lg:aspect-[696/712]">
            <!-- 0원 비용 구조 그래픽 (이미지 미정 → 의미 기반 그래픽) -->
            <div class="w-full max-w-[440px] rounded-xl bg-default p-6 shadow-[0_12px_32px_rgba(20,66,220,.10)] ring-1 ring-accent-line sm:p-8">
              <p class="text-title text-highlighted">{{ c.reasonsTitle }}</p>
              <ol class="mt-6 space-y-4">
                <li v-for="x in reasons" :key="x.r" class="grid grid-cols-[96px_1fr] items-center gap-3">
                  <span class="text-small" :class="x.r === 1 ? 'font-extrabold text-highlighted' : 'text-toned'"><b class="mr-1.5 tabular-nums">{{ x.r }}</b>{{ x.t }}</span>
                  <span class="h-3 rounded-full bg-elevated"><span class="block h-full rounded-full" :class="x.r === 1 ? 'bg-primary' : 'bg-ink-300'" :style="{ width: `${x.w}%` }" /></span>
                </li>
              </ol>
              <p class="mt-6 text-caption text-muted">{{ c.survey }}</p>
            </div>
          </div>
        </div>
        <div class="order-1 lg:order-2 lg:col-span-5">
          <SectionHead :eyebrow="c.eyebrow" :title="c.title" :lead="c.lead" />
          <UAccordion class="mt-8" :items="accItems" default-value="0" :ui="acc" />
          <p class="mt-6 flex items-center gap-2 text-small text-toned"><UIcon name="i-tabler-info-circle" class="size-4 text-dimmed" />{{ c.priceNote }}<ConfirmTag label="0원 네 항목 전 상품 적용 여부 운영팀 확인" /></p>
          <ULink to="/pricing" class="group mt-6 inline-flex items-center gap-1 text-body font-bold text-accent">{{ c.pricingLink }} <UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink>
        </div>
      </div>

      <template v-else>
        <SectionHead :eyebrow="c.eyebrow" :title="c.title" :lead="c.lead" layout="split" />
        <div class="mt-12 grid gap-6 md:mt-16 lg:grid-cols-2 lg:gap-8">
          <div class="rounded-xl border border-default p-6 sm:p-8">
            <p class="text-[56px] font-extrabold leading-[64px] tracking-[-0.03em] text-accent">{{ c.b.zero }}</p>
            <ul class="mt-6 flex flex-wrap gap-2">
              <li v-for="t in c.b.zeroItems" :key="t" class="rounded-md bg-accent-soft px-3 py-1.5 text-small font-semibold text-accent">{{ t }}</li>
            </ul>
            <p class="mt-6 text-body text-toned">{{ c.accordion[1]!.content }}</p>
          </div>
          <div class="rounded-xl border border-default p-6 sm:p-8">
            <p class="text-title">{{ c.reasonsTitle }}</p>
            <ol class="mt-6 space-y-4">
              <li v-for="x in reasons" :key="x.r" class="grid grid-cols-[96px_1fr] items-center gap-3">
                <span class="text-small" :class="x.r === 1 ? 'font-extrabold text-highlighted' : 'text-toned'"><b class="mr-1.5">{{ x.r }}</b>{{ x.t }}</span>
                <span class="h-3 rounded-full bg-elevated"><span class="block h-full rounded-full" :class="x.r === 1 ? 'bg-primary' : 'bg-ink-300'" :style="{ width: `${x.w}%` }" /></span>
              </li>
            </ol>
            <p class="mt-6 text-caption text-muted">{{ c.survey }}</p>
          </div>
        </div>
        <div class="mt-8 flex flex-col gap-4 border-t border-default pt-6 md:flex-row md:items-center md:justify-between">
          <p class="text-small text-toned">{{ c.priceNote }}</p>
          <ULink to="/pricing" class="group inline-flex items-center gap-1 text-body font-bold text-accent">{{ c.pricingLink }} <UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink>
        </div>
      </template>
    </div>
  </section>
</template>
