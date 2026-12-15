<script setup lang="ts">
/** 02 WHY BAROBILL — 좌우 분할 머리말 + 미니 UI 카드 3장. 열 전체가 링크(02-1~02-3 스크롤)
 * hover: 패널 4px 떠오름 + 옅은 primary 테두리 + 부드러운 그림자 + 제목 accent. 들어갈 때 0.35s, 나올 때 0.5s cubic-bezier(.22,1,.36,1)로 반응은 빠르고 복귀는 여유 있게. 동작 줄이기면 이동 없이 색만 */
import { why } from '~/data/home'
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
              <span class="type-h3 text-highlighted transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:duration-[350ms] group-hover:text-accent">{{ it.label }}</span>
            </span>
            <span class="mt-6 block aspect-[2/1] w-full rounded-xl bg-muted p-6 ring-1 ring-transparent transition-[translate,box-shadow,--tw-ring-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:duration-[350ms] group-hover:-translate-y-1 group-hover:shadow-[0_12px_32px_-12px_rgb(0_0_0/0.18)] group-hover:ring-primary/40 motion-reduce:group-hover:translate-y-0 md:aspect-[4/3] lg:aspect-[6/5] lg:p-8">
              <GraphicRetention v-if="it.key === 'stability'" v-bind="why.retention" />
              <GraphicDocsNodes v-else-if="it.key === 'integration'" />
              <GraphicCostBars v-else v-bind="why.cost" />
            </span>
            <span class="type-body mt-6 block text-toned">{{ it.desc }}<ConfirmTag v-if="it.key === 'stability'" :label="why.retention.review" /></span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
