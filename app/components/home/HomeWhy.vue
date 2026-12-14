<script setup lang="ts">
/** 02 WHY BAROBILL — 좌우 분할 머리말 + 미니 UI 카드 3장. 열 전체가 링크(02-1~02-3 스크롤) */
import { why } from '~/data/home'
// 검토용: ?why2=1|2|3|4 이면 연동 편의성 그림을 화면설계서 시안 1~3(REF-116~118) · 4(사용자 시안 12-14) 일러스트로 바꿔 본다(기본값은 기존 그림)
const why2 = computed(() => String(useRoute().query.why2 ?? ''))
</script>

<template>
  <section id="m02" class="bb-section bg-default" aria-labelledby="m02-title" data-section="why">
    <div class="bb-container">
      <BbSectionHeader id="m02-title" :eyebrow="why.eyebrow" :title="why.title" :lead="why.lead" layout="split" size="h1" />
      <ul class="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-6 lg:gap-8">
        <li v-for="it in why.items" :key="it.key">
          <a :href="it.to" class="group flex flex-col items-center text-center focus-visible:outline-offset-4" data-component="BbWhyCard">
            <span class="flex items-center gap-2">
              <UIcon :name="it.icon" class="size-6 text-accent" />
              <span class="type-h3 text-highlighted">{{ it.label }}</span>
            </span>
            <span class="mt-6 block aspect-[2/1] w-full rounded-xl bg-muted p-6 ring-1 ring-transparent transition-colors group-hover:ring-accented md:aspect-[4/3] lg:aspect-[6/5] lg:p-8">
              <GraphicRetention v-if="it.key === 'stability'" v-bind="why.retention" />
              <template v-else-if="it.key === 'integration'"><IllustWhyFlow v-if="why2 === '1'" /><IllustWhyNodes v-else-if="why2 === '2'" /><IllustWhyHex v-else-if="why2 === '3'" /><IllustWhySteps v-else-if="why2 === '4'" /><GraphicDocsNodes v-else /></template>
              <GraphicCostBars v-else v-bind="why.cost" />
            </span>
            <span class="type-body mt-6 block text-toned">{{ it.desc }}<ConfirmTag v-if="it.key === 'stability'" :label="why.retention.review" /></span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
