<script setup lang="ts">
const concept = useConcept()
const items = [
  { t: '운영 안정성', to: '#m02-1', d: '오랜 운영 경험과 안정적인 처리 환경을 바탕으로 기업의 지속적인 서비스 운영을 지원합니다.' },
  { t: '연동 편의성', to: '#m02-2', d: '인증키 즉시 발급부터 무료 테스트, AI 친화적인 개발 문서까지. 개발 부담을 줄이고 효율적인 연동을 지원합니다.' },
  { t: '비용 경쟁력', to: '#m02-3', d: '합리적인 이용 단가로 초기 도입부터 지속적인 서비스 운영까지 기업의 비용 부담을 줄입니다.' }
]
</script>

<template>
  <section id="m02" class="bb-section bg-default" aria-labelledby="m02-title">
    <div class="bb-container">
      <div data-reveal class="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div class="lg:col-span-7">
          <p class="eyebrow-mono"><span>00</span>WHY BAROBILL</p>
          <h2 id="m02-title" class="mt-3 text-h2">기업이 원하는 API,<br>바로빌을 선택하는 이유 3가지</h2>
        </div>
        <p class="text-[16px] leading-[26px] text-toned lg:col-span-5 lg:text-right">바로빌은 2009년부터 쌓아 온 운영 노하우,<br class="max-lg:hidden"> 빠르고 간편한 연동, 합리적인 단가로 선택받습니다.</p>
      </div>

      <ul class="mt-12 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-6 lg:gap-8">
        <li v-for="(it, i) in items" :key="it.t" data-reveal :data-reveal-delay="i + 1">
          <a :href="it.to" class="group block focus-visible:outline-offset-4" :aria-label="it.t">
            <div :class="concept === 'b' ? 'why-light' : 'why-card text-white'" class="relative aspect-[6/5] overflow-hidden rounded-xl p-6 transition-transform duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:shadow-[0_24px_48px_-20px_rgba(29,69,178,.55)] lg:p-7">
              <p class="relative z-10 text-[18px] font-bold leading-[28px]">{{ it.t }}</p>

              <!-- 1 운영 안정성 -->
              <template v-if="i === 0">
                <p class="relative z-10 mt-5 text-[44px] font-extrabold leading-none tracking-[-0.03em] lg:text-[52px]">93.3<span class="text-[24px]">%</span></p>
                <p class="relative z-10 mt-2 text-[14px] text-white/80">2009년 연동 고객 유지율<ConfirmTag label="02-1 표현과 통일 · 법무 확인" /></p>
                <p class="absolute bottom-6 left-6 z-10 text-[12px] text-white/60 lg:left-7">2026년 11월 조사 기준</p>
                <svg class="absolute -bottom-10 -right-8 size-48 lg:size-56" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e5ecff" /><stop offset="1" stop-color="#6d94ff" /></linearGradient></defs><circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="8" /><circle cx="60" cy="60" r="46" fill="none" stroke="url(#rg)" stroke-width="8" stroke-linecap="round" stroke-dasharray="270 289" transform="rotate(-90 60 60)" style="filter:drop-shadow(0 0 8px rgba(165,189,255,.7))" /><circle cx="60" cy="60" r="30" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="1" /></svg>
              </template>

              <!-- 2 연동 편의성: 요청 → 인증키 → 테스트 흐름 -->
              <template v-else-if="i === 1">
                <div class="absolute inset-x-6 bottom-6 top-16 lg:inset-x-7" aria-hidden="true">
                  <svg class="absolute inset-0 h-full w-full" viewBox="0 0 300 160" preserveAspectRatio="none"><path d="M128 52 C 158 52, 158 34, 180 34 M128 52 C 158 52, 158 110, 180 110" stroke="rgba(255,255,255,.55)" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke" /></svg>
                  <div class="absolute left-0 top-[18%] w-[44%] rounded-xl bg-white p-3 text-neutral-900 shadow-lg"><span class="flex items-center gap-1.5 text-[10px] font-bold"><i class="size-2 rounded-full bg-primary" />파트너 등록</span><span class="mt-1 block text-[9px] text-neutral-500">테스트·운영 인증키 동시 발급</span><span class="mt-3 flex items-center gap-1 rounded-md bg-brand-50 px-2 py-1.5 text-[10px] font-bold text-brand-700"><UIcon name="i-tabler-key" class="size-3" />인증키 발급</span></div>
                  <div class="absolute right-0 top-[4%] w-[40%] rounded-xl bg-white/95 p-3 text-neutral-900 shadow-lg"><span class="flex items-center gap-1.5"><i class="size-2 rounded-full bg-emerald-500" /><b class="text-[10px]">테스트</b></span><span class="mt-1 block text-[9px] text-neutral-500">포인트 1만 점 지급</span></div>
                  <div class="absolute bottom-[6%] right-0 w-[40%] rounded-xl bg-white/95 p-3 text-neutral-900 shadow-lg"><span class="flex items-center gap-1.5"><i class="size-2 rounded-full bg-emerald-500" /><b class="text-[10px]">운영 전환</b></span><span class="mt-1 block text-[9px] text-neutral-500">인증키만 교체</span></div>
                </div>
              </template>

              <!-- 3 비용 경쟁력 -->
              <template v-else>
                <div class="absolute -right-4 bottom-6 left-10 top-20 rounded-l-2xl bg-white p-5 text-neutral-900 shadow-xl lg:left-12" aria-hidden="true">
                  <p class="text-[11px] font-semibold text-neutral-500">월 이용 비용 비교</p>
                  <div class="mt-4 grid grid-cols-[44px_1fr] items-center gap-y-3 text-[11px]">
                    <b class="text-brand-700">바로빌</b><span class="flex items-center gap-2"><i class="h-4 w-[28%] rounded bg-gradient-to-r from-brand-500 to-brand-400" /><em class="not-italic text-[10px] font-bold text-brand-600">0원</em></span>
                    <span class="text-neutral-500">A사</span><i class="h-4 w-[57%] rounded bg-neutral-200" />
                    <span class="text-neutral-500">B사</span><i class="h-4 w-full rounded bg-neutral-200" />
                  </div>
                  <p class="mt-3 text-[10px] font-semibold text-brand-700">도입비 · 기본료 · 유지보수비 0원</p>
                </div>
              </template>
            </div>
            <p class="mt-5 text-[15px] leading-[25px] text-toned">{{ it.d }}</p>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.why-light { background: radial-gradient(at 90% 0%, #ffffff, transparent 55%), linear-gradient(155deg, #f2f6ff 0%, #e5ecff 60%, #ccd9ff 100%); color: #0b1b47; box-shadow: inset 0 0 0 1px #ccd9ff; }
.why-light .text-white\/80 { color: #3d4d6e; } .why-light .text-white\/60 { color: #61708e; }
.why-light :deep(circle[stroke='rgba(255,255,255,.12)']) { stroke: rgba(41,98,255,.12); }
.why-light :deep(circle[stroke='rgba(255,255,255,.08)']) { stroke: rgba(41,98,255,.1); }
.why-light :deep(stop[stop-color='#e5ecff']) { stop-color: #6d94ff; } .why-light :deep(stop[stop-color='#6d94ff']) { stop-color: #2962ff; }
.why-light :deep(path[stroke='rgba(255,255,255,.55)']) { stroke: rgba(41,98,255,.45); }
:global(.dark) .why-light { background: linear-gradient(155deg, #13213f, #0f1d3a); color: #fff; box-shadow: inset 0 0 0 1px rgba(109,148,255,.25); }
.why-card { background: radial-gradient(at 85% 0%, rgba(109, 148, 255, .55), transparent 55%), linear-gradient(160deg, #1d45b2 0%, #122b70 55%, #0b1b47 100%); }
</style>
