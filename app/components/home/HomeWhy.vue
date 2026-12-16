<script setup lang="ts">
/** 02 WHY BAROBILL — 좌우 분할 머리말 + 미니 UI 카드 3장. 열 전체가 링크(02-1~02-3 스크롤)
 * hover: 패널 4px 떠오름 + 옅은 primary 테두리 + 부드러운 그림자 + 제목 accent. 들어갈 때 0.35s, 나올 때 0.5s cubic-bezier(.22,1,.36,1)로 반응은 빠르고 복귀는 여유 있게. 동작 줄이기면 이동 없이 색만 */
import { why } from '~/data/home'
</script>

<template>
  <section id="m02" class="bb-section bg-default" aria-labelledby="m02-title" data-section="why">
    <div class="bb-container">
      <BbSectionHeader id="m02-title" :eyebrow="why.eyebrow" :title="why.title" :lead="why.lead" lead-accent="바로빌은" layout="split" size="h1" scale="main" />
      <ul class="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 lg:-mb-[7px] lg:mt-[70px] lg:gap-8">
        <li v-for="it in why.items" :key="it.key">
          <!-- Figma Bb/WhyCard(328): 회색 카드 안에 제목 → 흰 그래픽 패널 → 설명. 카드 전체가 링크 -->
          <a :href="it.to" class="group flex h-full flex-col items-center gap-5 rounded-[18px] lg:h-[450px] bg-muted px-6 pt-8 pb-8 text-center ring-1 ring-transparent transition-[translate,box-shadow,--tw-ring-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_32px_-12px_rgb(0_0_0/0.18)] hover:ring-primary/40 hover:duration-[350ms] focus-visible:outline-offset-4 motion-reduce:hover:translate-y-0" data-component="BbWhyCard">
            <span class="text-[22px] font-bold leading-8 text-highlighted transition-colors duration-500 group-hover:text-accent group-hover:duration-[350ms]">{{ it.label }}</span>
            <span class="flex w-full flex-col items-center gap-[30px]">
              <span class="flex min-h-[220px] w-full items-center justify-center rounded-[16px] bg-default" :class="it.key === 'stability' ? 'px-7 py-[46px] ring-1 ring-default ring-inset' : it.key === 'integration' ? 'px-1 py-[21px]' : 'px-1 py-[22px]'">
                <GraphicRetention v-if="it.key === 'stability'" v-bind="why.retention" />
                <GraphicDocsNodes v-else-if="it.key === 'integration'" class="max-w-[304px]" />
                <GraphicCostBars v-else v-bind="why.cost" />
              </span>
              <span class="text-[18px] leading-7 text-default">{{ it.desc }}<ConfirmTag v-if="it.key === 'stability'" :label="why.retention.review" /></span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
