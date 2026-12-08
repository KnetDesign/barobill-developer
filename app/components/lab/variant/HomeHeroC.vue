<script setup lang="ts">
/**
 * [Design Lab 제안 · C안] 01 Hero — 스타일 DNA v0.1 적용
 * 와이어프레임 공통 목적(H1 2줄 · 리드에 API 이름 · CTA 2개 · 로고 띠)은 그대로, 시각 재료만 교체.
 * 재료: bb-r-field(딥 블루 필드) · bb-r-grain · GraphicPlates(적층 글래스) — 근거 핀 p12·p16·p21·p22
 * 채택 전까지 운영 페이지(app/pages/index.vue)에서 쓰지 않는다.
 */
const logos = ['카카오', '다이소', '코카콜라', 'W컨셉', '현대벤디스', '국가철도공단', '농협정보시스템', 'KB신용정보', '카카오모빌리티', '후지필름', '토스모바일', 'KT엠모바일', '효성ITX', '신세계디에프', '영풍문고', '캐치테이블']
const eyebrow = '기업 업무·데이터 연동 · SINCE 2009'
const lead1 = '기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.'
const lead2 = '세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지 바로빌 API로 완성하세요.'
</script>

<template>
  <section class="bb-r-type-mix" aria-labelledby="hero-title">
    <div class="bb-r-field bb-r-grain overflow-hidden pt-16 text-white" data-depth="1" style="--fx: 78%; --fy: 10%">
      <div class="bb-container grid items-center gap-10 py-16 lg:min-h-[640px] lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div class="lg:col-span-6">
          <p class="text-eyebrow text-brand-200">{{ eyebrow }}</p>
          <h1 id="hero-title" class="mt-4 text-display text-white">기술의 연결,<br>더 큰 비즈니스 가치</h1>
          <p class="mt-6 max-w-[540px] text-body text-white/72 md:text-title md:font-normal">{{ lead1 }} {{ lead2 }}</p>
          <div class="mt-10 flex flex-col gap-3 sm:flex-row">
            <UButton to="/signup" size="xl" class="h-12 justify-center bg-white px-7 text-body text-[#0a2a9e] hover:bg-white/90 sm:min-w-44">테스트 시작하기</UButton>
            <UButton to="/support/contact" size="xl" color="neutral" variant="outline" class="h-12 justify-center bg-white/5 px-7 text-body text-white ring-white/35 backdrop-blur hover:bg-white/12 sm:min-w-32">견적 문의</UButton>
          </div>
        </div>
        <div class="relative mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none">
          <GraphicPlates :count="3" :glow="0.6" />
        </div>
      </div>
    </div>
    <div class="relative h-[72px] overflow-hidden border-b border-default bg-default md:h-24" aria-label="바로빌을 이용하는 고객사">
      <div class="absolute inset-0 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul class="flex h-full w-max items-center gap-[88px] pr-[88px] [animation:bb-marquee_80s_linear_infinite]">
          <li v-for="(l, i) in [...logos, ...logos]" :key="i" class="whitespace-nowrap text-[18px] font-extrabold tracking-[-0.02em] text-dimmed md:text-[20px]" :aria-hidden="i >= logos.length">{{ l }}</li>
        </ul>
      </div>
      <span class="absolute right-2 top-2"><ConfirmTag label="고객사 로고·실명 게재 재동의 필요 (PM-D-12)" /></span>
    </div>
  </section>
</template>
