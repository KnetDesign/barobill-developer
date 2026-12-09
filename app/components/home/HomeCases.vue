<script setup lang="ts">
// [재동의 필요] 고객사 실명·인용·사진 — 게재 동의 및 도입 연도 확인 전
const feature = { q: '“…당사가 사용하고있는 사이트와 연동되어 사이트에서 바로 세금계산서 발행되어 수 천 건에 해당하는 세금계산서를 편리하게 발행하고 있습니다.”', c: '㈜더블유컨셉코리아', i: '이커머스(패션 플랫폼)', y: '2012년' }
const smalls = [
  { q: '“API연동 경험이 없더라도 바로빌 개발자센터를 통한다면 어렵지 않게, 문제없이 구현이 가능할 것 입니다.”', c: '㈜비락', i: '식음료 제조(유제품·음료)', y: '2022년' },
  { q: '“…월 마감 후 계산서 맞추는 작업 시간을 대폭 감소시켜 업무 효율을 향상 시켰습니다.”', c: '학교법인 인제학원', i: '교육·의료(인제대·백병원)', y: '2020년' }
]
</script>

<template>
  <section class="bb-section bg-default" aria-labelledby="m04-title">
    <div class="bb-container">
      <div class="text-center">
        <p class="text-eyebrow text-accent">고객 사례</p>
        <h2 id="m04-title" class="mt-3 text-h2">고객이 직접 경험한 효과를<br>도입 사례로 확인하세요<ConfirmTag label="고객사 게재 동의 · 도입 연도 · 사진 사용 동의 확인" /></h2>
      </div>
      <div class="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <NuxtLink to="/support/customers" class="group flex flex-col overflow-hidden rounded-2xl border border-default bg-muted lg:col-span-7">
          <div class="relative aspect-[16/7] overflow-hidden bg-[linear-gradient(140deg,#1d45b2,#0b1b47)]">
            <span class="absolute inset-0 grid place-items-center text-[13px] text-white/60 transition-transform duration-500 group-hover:scale-[1.03]">고객 인터뷰 사진 · 실제 이미지 수급 후 교체</span>
          </div>
          <div class="flex flex-1 flex-col p-6 lg:p-8">
            <p class="text-[18px] font-bold leading-[28px] text-highlighted lg:text-[20px] lg:leading-[30px]">{{ feature.q }}</p>
            <p class="mt-auto pt-6 text-[13px] text-muted">{{ feature.c }} · {{ feature.i }}<br>도입 시기 {{ feature.y }}</p>
          </div>
        </NuxtLink>
        <div class="grid gap-6 lg:col-span-5 lg:gap-8">
          <NuxtLink v-for="c in smalls" :key="c.c" to="/support/customers" class="flex flex-col rounded-2xl border border-default bg-default p-6 transition-[border-color,box-shadow] hover:border-accented hover:shadow-[0_8px_24px_-16px_rgba(18,43,112,.3)] lg:p-8">
            <p class="text-[16px] font-semibold leading-[25px] text-highlighted">{{ c.q }}</p>
            <p class="mt-auto pt-6 text-[13px] text-muted">{{ c.c }} · {{ c.i }}<br>도입 시기 {{ c.y }}</p>
          </NuxtLink>
        </div>
      </div>
      <div class="mt-10 text-center"><ULink to="/support/customers" class="group inline-flex items-center gap-1 text-[15px] font-bold text-highlighted hover:text-accent">고객사 레퍼런스 더보기<UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink></div>
    </div>
  </section>
</template>
