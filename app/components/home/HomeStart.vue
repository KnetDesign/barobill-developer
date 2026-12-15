<script setup lang="ts">
const concept = useConcept() // b = Light: 연한 블루(#EBF1FF) 면
const steps = [
  { t: '파트너 등록 즉시 인증키 발급', d: '테스트·운영 인증키가 함께 발급됩니다.', s: '등록만으로 과금되거나 운영 연동이 시작되지 않습니다.' },
  { t: '운영과 같은 테스트 환경', d: '테스트 포인트 1만 점이 자동 지급됩니다.', s: '실제 데이터·과금 없이 안전하게 연동을 테스트할 수 있습니다.' },
  { t: '인증키만 바꿔서 운영 전환', d: '별도 승인 없이 전환합니다.', s: '' }
]
</script>

<template>
  <section id="m02-4" class="relative isolate scroll-mt-16 overflow-hidden" :class="concept === 'b' ? 's24-light' : 'bg-[#2962ff] text-white'" aria-labelledby="m02-4-title">
    <div class="pointer-events-none absolute -right-40 -top-40 -z-10 size-[640px] rounded-full bg-[radial-gradient(circle,rgba(165,189,255,.55),transparent_65%)]" aria-hidden="true" />
    <div class="pointer-events-none absolute -bottom-24 -left-16 -z-10 opacity-[.12]" aria-hidden="true"><CapsuleSymbol :size="420" mono :glow="false" /></div>
    <div class="bb-container bb-section">
      <div class="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div class="lg:col-span-7">
          <p class="eyebrow-mono" :class="concept === 'b' ? '' : '!text-white/80'">시작도 간단하게</p>
          <h2 id="m02-4-title" data-reveal="words" class="mt-3 text-h2 text-white">테스트부터 운영까지,<br>간편하게 바로 시작하세요</h2>
        </div>
        <p class="text-[16px] leading-[26px] text-white/80 lg:col-span-5">파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다. 연동 상담이 필요하시면 운영팀이 신속하게 도와드립니다.</p>
      </div>
      <ol data-reveal="stagger" class="mt-12 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
        <li v-for="(s, i) in steps" :key="s.t" class="relative rounded-xl bg-white/12 p-6 text-center ring-1 ring-white/20 backdrop-blur-sm md:p-8">
          <span class="mx-auto grid size-10 place-items-center rounded-full bg-white text-[15px] font-bold text-[#2962ff]">{{ i + 1 }}</span>
          <p class="mt-5 text-[18px] font-bold leading-[28px]">{{ s.t }}</p>
          <p class="mt-2 text-[15px] leading-[24px] text-white/90">{{ s.d }}</p>
          <p v-if="s.s" class="mt-1 text-[13px] leading-[20px] text-white/65">{{ s.s }}</p>
          <span v-if="i < 2" class="absolute -right-4 top-1/2 z-10 hidden size-7 -translate-y-1/2 place-items-center rounded-full bg-white/20 md:grid" aria-hidden="true"><UIcon name="i-tabler-chevron-right" class="size-4" /></span>
        </li>
      </ol>
      <div class="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <UButton to="/signup" size="xl" color="neutral" class="h-12 w-full justify-center rounded-lg bg-white px-7 text-[16px] font-semibold text-[#1d45b2] hover:bg-white/90 sm:w-auto">테스트 시작하기</UButton>
        <ULink to="/support/contact" class="group inline-flex items-center gap-1 text-[15px] font-bold text-white">연동 상담<UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.s24-light { background: radial-gradient(at 85% 0%, #ccd9ff, transparent 45%), #ebf1ff; color: #0b1b47; }
.s24-light :deep(.text-white) { color: #0b1b47; }
.s24-light :deep(.text-white\/70), .s24-light :deep(.\!text-white\/80) { color: #1d45b2 !important; }
.s24-light :deep(.text-white\/80), .s24-light :deep(.text-white\/90) { color: #3d4d6e; }
.s24-light :deep(.text-white\/65) { color: #61708e; }
.s24-light :deep(.bg-white\/12) { background: #fff; box-shadow: 0 16px 32px -24px rgba(18,43,112,.35); }
.s24-light :deep(.ring-white\/20) { --tw-ring-color: #ccd9ff; }
.s24-light :deep(.bg-white\/20) { background: #ccd9ff; color: #1d45b2; }
.s24-light :deep(.text-\[\#2962ff\].bg-white) { background: #2962ff; color: #fff; }
.s24-light :deep(.text-\[\#1d45b2\].bg-white) { background: #2962ff; color: #fff; }
:global(.dark) .s24-light { background: #0f1d3a; color: #fff; }
</style>
