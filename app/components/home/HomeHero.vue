<script setup lang="ts">
// 확정 메인 v2 · 히어로 2종: a = Dark(지평선 글로우, 확정) / b = Light(밝은 면 + 발행 UI 카드, Figma 'ligth')
const concept = useConcept()
// [재동의 필요] 고객사 로고 — 공식 로고 파일·게재 동의 전까지 워드마크로 표기 (Figma type1은 실제 로고 사용)
const logos = ['kakao', 'toss mobile', 'KB신용정보', 'KORAIL', 'FUJIFILM', 'Coca-Cola', 'kakao mobility', '다이소', 'W컨셉', '현대벤디스', '농협정보시스템', 'KT엠모바일']
</script>

<template>
  <section aria-labelledby="hero-title">
    <!-- ===== Light 히어로 ===== -->
    <div v-if="concept === 'b'" class="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f2f6ff_0%,#ffffff_100%)] dark:bg-[linear-gradient(180deg,#0b1220,#0a0f18)]">
      <div class="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(rgba(41,98,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(41,98,255,.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000,transparent)]" aria-hidden="true" />
      <div class="pointer-events-none absolute -right-40 -top-40 -z-10 size-[720px] rounded-full bg-[radial-gradient(circle,rgba(109,148,255,.28),transparent_65%)]" aria-hidden="true" />
      <div class="bb-container grid items-center gap-14 py-20 lg:min-h-[620px] lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div class="lg:col-span-6">
          <p data-reveal class="text-eyebrow text-accent">기업 업무·데이터 연동 · SINCE 2009</p>
          <h1 id="hero-title" data-reveal data-reveal-delay="1" class="mt-4 text-display text-highlighted">기술의 연결,<br>더 큰 비즈니스 가치</h1>
          <p data-reveal data-reveal-delay="2" class="mt-6 max-w-[520px] text-[16px] leading-[26px] text-toned md:text-[18px] md:leading-[30px]">기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결. 세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지 바로빌 API로 완성하세요.</p>
          <div data-reveal data-reveal-delay="3" class="mt-10 flex flex-col gap-3 sm:flex-row">
            <UButton to="/signup" size="xl" class="h-12 justify-center rounded-[10px] px-7 text-[16px] font-semibold sm:w-44">테스트 시작하기</UButton>
            <UButton to="/support/contact" size="xl" color="neutral" variant="outline" class="h-12 justify-center rounded-[10px] px-6 text-[16px] font-semibold sm:w-32">견적 문의</UButton>
          </div>
          <p class="mt-12 flex items-center gap-4 text-[13px] text-muted"><span><b class="text-highlighted">2009</b>년부터</span><i class="h-3 w-px bg-accented" /><span>국세청 지정 시스템사업자</span></p>
        </div>
        <!-- 발행 UI 카드 묶음 -->
        <div data-reveal data-reveal-delay="2" class="relative lg:col-span-6" role="img" aria-label="전자세금계산서 발행 화면과 계좌·카드 조회, 카카오 알림톡 서비스 카드">
          <div class="relative mx-auto max-w-[560px] lg:ml-auto lg:mr-0">
            <div class="w-[64%] overflow-hidden rounded-2xl border border-default bg-default shadow-[0_32px_64px_-32px_rgba(18,43,112,.45)]">
              <div class="flex items-center gap-3 border-b border-default px-5 py-3.5"><span class="flex gap-1.5"><i class="size-2 rounded-full bg-accented" /><i class="size-2 rounded-full bg-accented" /><i class="size-2 rounded-full bg-accented" /></span><b class="text-[13px] text-highlighted">전자세금계산서 발행</b></div>
              <dl class="px-5 py-3 text-[13px]">
                <div class="flex justify-between border-b border-muted py-3"><dt class="text-muted">공급자</dt><dd class="font-semibold text-highlighted">(주)우리회사</dd></div>
                <div class="flex justify-between border-b border-muted py-3"><dt class="text-muted">공급받는자</dt><dd class="font-semibold text-highlighted">(주)거래처</dd></div>
                <div class="flex justify-between py-3"><dt class="text-muted">상태</dt><dd class="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400"><UIcon name="i-tabler-check" class="size-4" />국세청 전송 완료</dd></div>
              </dl>
              <div class="mx-5 mb-5 rounded-xl bg-[#0b1b47] p-4 font-mono text-[12px] leading-[20px] text-[#c7d6ff]"><span class="font-bold text-[#6d94ff]">POST</span> /tax-invoice/issue<br><span class="text-emerald-300">200 OK</span></div>
            </div>
            <div class="absolute right-0 top-[12%] grid w-[38%] gap-3">
              <div v-for="c in [{ t: '계좌 통합 조회', d: '입금 내역 수집', i: 'i-tabler-building-bank' }, { t: '카드 통합 조회', d: '법인카드 사용 내역', i: 'i-tabler-credit-card' }, { t: '카카오 알림톡', d: '발행 알림 전송', i: 'i-tabler-message-chatbot' }]" :key="c.t" class="flex items-center gap-3 rounded-xl border border-default bg-default px-4 py-3 shadow-[0_16px_32px_-20px_rgba(18,43,112,.4)]">
                <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent"><UIcon :name="c.i" class="size-5" /></span>
                <span class="min-w-0"><b class="block truncate text-[13px] text-highlighted">{{ c.t }}</b><span class="block truncate text-[11px] text-muted">{{ c.d }}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== Dark 히어로 (확정) ===== -->
    <div v-else class="relative isolate overflow-hidden bg-[#050d2e] text-white">
      <!-- 지평선 글로우 (type1 히어로 그래픽을 CSS로 재현: 이미지 없이 선명, 반응형) -->
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute left-1/2 top-[-30%] h-[80%] w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_30%,rgba(41,98,255,.38),transparent_62%)]" />
        <div class="absolute left-1/2 top-[52%] h-[70%] w-[110%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_60%,rgba(41,98,255,.75),transparent_60%)] md:top-[48%]" />
        <div class="stars absolute inset-0 opacity-60" />
        <div class="horizon absolute left-1/2 aspect-square w-[260%] -translate-x-1/2 rounded-full bg-[#050d2e] md:w-[190%]" />
      </div>
      <div class="bb-container flex min-h-[600px] flex-col items-center pt-20 pb-56 text-center md:min-h-[720px] md:pt-28">
        <p data-reveal class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] py-1.5 pl-3 pr-4 text-[13px] font-semibold text-white/85 backdrop-blur"><span class="size-1.5 rounded-full bg-emerald-400 [animation:bb-pulse-dot_2s_ease-out_infinite]" aria-hidden="true" />기업 업무·데이터 연동 · SINCE 2009</p>
        <h1 id="hero-title" data-reveal data-reveal-delay="1" class="headline mt-6 text-display">기술의 연결,<br>더 큰 비즈니스 가치</h1>
        <p data-reveal data-reveal-delay="2" class="mt-6 max-w-[620px] text-[16px] leading-[26px] text-white/72 md:text-[18px] md:leading-[30px]">
          기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.<br class="max-sm:hidden"> 세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지 바로빌 API로 완성하세요.
        </p>
        <div data-reveal data-reveal-delay="3" class="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <UButton to="/signup" size="xl" color="neutral" variant="solid" class="h-12 justify-center rounded-[10px] bg-white px-7 text-[16px] font-semibold text-[#0b1b47] hover:bg-white/90 sm:w-44">테스트 시작하기</UButton>
          <UButton to="/support/contact" size="xl" color="neutral" variant="outline" trailing-icon="i-tabler-arrow-right" class="h-12 justify-center rounded-[10px] bg-white/5 px-6 text-[16px] font-semibold text-white ring-white/30 hover:bg-white/10 sm:w-36">견적 문의</UButton>
        </div>
      </div>
    </div>
    <div class="relative overflow-hidden border-b border-default bg-default" aria-label="바로빌을 이용하는 고객사">
      <div class="flex h-[76px] items-center [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul class="flex w-max items-center gap-20 pr-20 [animation:bb-marquee_80s_linear_infinite]">
          <li v-for="(l, i) in [...logos, ...logos]" :key="i" class="whitespace-nowrap text-[17px] font-extrabold tracking-[-0.02em] text-dimmed" :aria-hidden="i >= logos.length">{{ l }}</li>
        </ul>
      </div>
      <span class="absolute right-2 top-2"><ConfirmTag label="고객사 로고 게재 재동의 필요 · 공식 로고 파일 수급 필요" /></span>
    </div>
  </section>
</template>

<style scoped>
.headline { background: linear-gradient(180deg, #fff 30%, #c9d8ff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.stars { background-image: radial-gradient(1px 1px at 12% 22%, rgba(255,255,255,.7), transparent), radial-gradient(1px 1px at 28% 64%, rgba(255,255,255,.5), transparent), radial-gradient(1.5px 1.5px at 46% 18%, rgba(255,255,255,.6), transparent), radial-gradient(1px 1px at 63% 42%, rgba(255,255,255,.5), transparent), radial-gradient(1px 1px at 78% 16%, rgba(255,255,255,.7), transparent), radial-gradient(1.5px 1.5px at 88% 58%, rgba(255,255,255,.45), transparent), radial-gradient(1px 1px at 6% 70%, rgba(255,255,255,.4), transparent), radial-gradient(1px 1px at 94% 30%, rgba(255,255,255,.5), transparent); mask-image: linear-gradient(180deg, #000 0%, transparent 70%); }
.horizon { animation: bb-breathe 6s ease-in-out infinite; top: calc(100% - 150px); box-shadow: 0 -2px 0 rgba(200, 225, 255, .95), 0 -14px 40px rgba(120, 170, 255, .9), 0 -60px 140px rgba(41, 98, 255, .85); }
@media (min-width: 768px) { .horizon { top: calc(100% - 190px); } }
</style>
