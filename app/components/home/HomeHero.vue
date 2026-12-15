<script setup lang="ts">
// 확정 메인 v2 · 히어로 2종: a = Dark(지평선 글로우, 확정) / b = Light(밝은 면 + 발행 UI 카드, Figma 'ligth')
const concept = useConcept()
// [재동의 필요] 고객사 로고 — 공식 로고 파일·게재 동의 전까지 워드마크로 표기 (Figma type1은 실제 로고 사용)
const logos = ['kakao', 'toss mobile', 'KB신용정보', 'KORAIL', 'FUJIFILM', 'Coca-Cola', 'kakao mobility', '다이소', 'W컨셉', '현대벤디스', '농협정보시스템', 'KT엠모바일']
</script>

<template>
  <section aria-labelledby="hero-title">
    <!-- ===== Light 히어로 (v3): 실제 세금계산서 문서 + 처리 타임라인 ===== -->
    <div v-if="concept === 'b'" class="relative isolate overflow-hidden bg-[#f6f8ff] dark:bg-[#0b1220]">
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute inset-0 [background-image:linear-gradient(rgba(41,98,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(41,98,255,.07)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_60%_70%_at_75%_45%,#000,transparent)]" />
        <div class="absolute -right-32 top-[-20%] size-[760px] rounded-full bg-[radial-gradient(circle,rgba(109,148,255,.35),transparent_62%)]" />
        <div class="absolute right-[28%] top-[55%] size-[360px] rounded-full bg-[radial-gradient(circle,rgba(0,174,255,.18),transparent_65%)]" />
        <div class="absolute -left-24 bottom-[-40%] opacity-[.05]"><CapsuleSymbol :size="560" :glow="false" /></div>
      </div>
      <div class="bb-container grid items-center gap-14 py-20 lg:min-h-[660px] lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div class="lg:col-span-5">
          <p data-reveal class="inline-flex items-center gap-2 rounded-md border border-brand-200 bg-white px-2.5 py-1 font-mono text-[12px] font-semibold tracking-[.04em] text-brand-700 shadow-sm dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300"><span class="size-1.5 rounded-full bg-emerald-500 [animation:bb-pulse-dot_2s_ease-out_infinite]" aria-hidden="true" />기업 업무·데이터 연동 · SINCE 2009</p>
          <h1 id="hero-title" data-reveal="words" data-reveal-delay="1" class="mt-5 text-display text-highlighted"><span class="bg-gradient-to-r from-brand-600 via-brand-500 to-[#00aeff] bg-clip-text text-transparent">기술의 연결,</span><br>더 큰 비즈니스 가치</h1>
          <p data-reveal data-reveal-delay="2" class="mt-6 max-w-[480px] text-[16px] leading-[26px] text-toned md:text-[18px] md:leading-[30px]">기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결. 세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지 바로빌 API로 완성하세요.</p>
          <div data-reveal data-reveal-delay="3" class="mt-10 flex flex-col gap-3 sm:flex-row">
            <UButton to="/signup" size="xl" trailing-icon="i-tabler-arrow-right" class="h-12 justify-center rounded-lg px-6 text-[16px] font-semibold shadow-[0_10px_24px_-10px_rgba(41,98,255,.7)] sm:w-48">테스트 시작하기</UButton>
            <UButton to="/support/contact" size="xl" color="neutral" variant="outline" class="h-12 justify-center rounded-lg bg-white px-6 text-[16px] font-semibold sm:w-32 dark:bg-transparent">견적 문의</UButton>
          </div>
          <dl class="mt-12 grid max-w-[440px] grid-cols-3 divide-x divide-default border-t border-default pt-6 text-left">
            <div class="pr-4"><dt class="font-mono text-[11px] text-muted">SINCE</dt><dd class="mt-1 text-[20px] font-extrabold tracking-[-0.02em] text-highlighted">2009</dd></div>
            <div class="px-4"><dt class="font-mono text-[11px] text-muted">REST · SOAP</dt><dd class="mt-1 text-[20px] font-extrabold tracking-[-0.02em] text-highlighted">13<span class="text-[14px] font-bold text-toned">개 API</span></dd></div>
            <div class="pl-4"><dt class="font-mono text-[11px] text-muted">국세청</dt><dd class="mt-1 text-[15px] font-bold leading-[30px] text-highlighted">지정 시스템사업자</dd></div>
          </dl>
        </div>

        <!-- 제품 장면: 세금계산서 문서 + 처리 타임라인 + 연결 서비스 -->
        <div data-reveal data-reveal-delay="2" class="relative lg:col-span-7 lg:pl-6" role="img" aria-label="전자세금계산서 발행 화면: 공급자·공급받는자·금액, 발행부터 국세청 전송 완료까지의 처리 상태, 계좌·카드 조회와 알림톡 서비스">
          <div class="relative mx-auto max-w-[640px]">
            <!-- 문서 -->
            <div class="relative w-[64%] overflow-hidden rounded-xl border border-default bg-default shadow-[0_40px_80px_-40px_rgba(18,43,112,.55),0_0_0_1px_rgba(18,43,112,.04)]">
              <div class="flex items-center justify-between border-b border-default bg-muted px-5 py-3">
                <span class="flex items-center gap-2 text-[13px] font-bold text-highlighted"><UIcon name="i-tabler-file-invoice" class="size-4 text-accent" />전자세금계산서</span>
                <span class="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">발행 완료</span>
              </div>
              <div class="grid grid-cols-2 gap-px bg-[var(--ui-border)] text-[12px]">
                <div class="bg-default p-4"><p class="font-mono text-[10px] text-muted">공급자</p><p class="mt-1 font-bold text-highlighted">(주)우리회사</p><p class="mt-0.5 font-mono text-[11px] text-muted">123-45-67890</p></div>
                <div class="bg-default p-4"><p class="font-mono text-[10px] text-muted">공급받는자</p><p class="mt-1 font-bold text-highlighted">(주)거래처</p><p class="mt-0.5 font-mono text-[11px] text-muted">987-65-43210</p></div>
              </div>
              <div class="grid grid-cols-3 border-t border-default px-4 py-4 text-[12px]">
                <div><p class="text-muted">공급가액</p><p class="mt-1 font-mono font-semibold text-highlighted">1,000,000</p></div>
                <div><p class="text-muted">세액</p><p class="mt-1 font-mono font-semibold text-highlighted">100,000</p></div>
                <div><p class="text-muted">합계</p><p class="mt-1 font-mono text-[14px] font-extrabold text-accent">1,100,000</p></div>
              </div>
              <!-- 처리 타임라인 -->
              <ol class="flex items-center gap-2 border-t border-default px-4 py-4 text-[11px] font-semibold">
                <li v-for="(st, i) in ['요청', '서명', '국세청 전송', '완료']" :key="st" class="flex flex-1 items-center gap-2">
                  <span class="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-3" /></span>
                  <span class="whitespace-nowrap text-toned">{{ st }}</span>
                  <i v-if="i < 3" class="h-px flex-1 bg-brand-200 dark:bg-brand-800" />
                </li>
              </ol>
            </div>
            <!-- 코드 응답 -->
            <div class="relative z-10 mt-4 ml-[30%] w-[52%] rounded-lg bg-[#0b1b47] p-4 font-mono text-[11px] leading-[19px] text-[#c7d6ff] shadow-[0_24px_48px_-20px_rgba(11,27,71,.7)]">
              <p><span class="font-bold text-[#6d94ff]">POST</span> /tax-invoice/issue</p>
              <p class="mt-1"><span class="text-emerald-300">200 OK</span> <span class="text-[#7a8bbd]">· 국세청 전송 완료</span></p>
            </div>
            <!-- 연결 서비스 -->
            <div class="absolute right-0 top-[10%] grid w-[33%] gap-2.5">
              <div v-for="c in [{ t: '계좌 통합 조회', d: '입금 내역 수집', i: 'i-tabler-building-bank' }, { t: '카드 통합 조회', d: '법인카드 사용 내역', i: 'i-tabler-credit-card' }, { t: '카카오 알림톡', d: '발행 알림 전송', i: 'i-tabler-message-chatbot' }]" :key="c.t" class="flex items-center gap-3 rounded-lg border border-default bg-default/95 px-3.5 py-3 shadow-[0_16px_32px_-20px_rgba(18,43,112,.45)] backdrop-blur">
                <span class="grid size-8 shrink-0 place-items-center rounded-md bg-accent-soft text-accent"><UIcon :name="c.i" class="size-4" /></span>
                <span class="min-w-0"><b class="block truncate text-[12px] text-highlighted">{{ c.t }}</b><span class="block truncate text-[11px] text-muted">{{ c.d }}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== Dark 히어로 (확정 v2 → v3: 로고 심볼 연결 도식) ===== -->
    <div v-else class="relative isolate overflow-hidden bg-[#040b26] text-white">
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="stars absolute inset-0 opacity-50" />
        <div class="absolute left-1/2 top-[38%] h-[780px] w-[1200px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_50%,rgba(41,98,255,.45),transparent_60%)]" />
        <div class="absolute left-1/2 top-[52%] h-[420px] w-[620px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,174,255,.30),transparent_65%)]" />
        <div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#040b26]" />
      </div>
      <div class="bb-container pt-20 pb-16 text-center md:pt-24 md:pb-20">
        <p data-reveal class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] py-1.5 pl-3 pr-4 font-mono text-[12px] font-medium tracking-[.04em] text-white/80 backdrop-blur"><span class="size-1.5 rounded-full bg-emerald-400 [animation:bb-pulse-dot_2s_ease-out_infinite]" aria-hidden="true" />기업 업무·데이터 연동 · SINCE 2009</p>
        <h1 id="hero-title" data-reveal="words" data-reveal-delay="1" class="headline mt-6 text-display">기술의 연결,<br>더 큰 비즈니스 가치</h1>
        <p data-reveal data-reveal-delay="2" class="mx-auto mt-6 max-w-[620px] text-[16px] leading-[26px] text-white/70 md:text-[18px] md:leading-[30px]">기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.<br class="max-sm:hidden"> 세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지 바로빌 API로 완성하세요.</p>
        <div data-reveal data-reveal-delay="3" class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <UButton to="/signup" size="xl" color="neutral" class="h-12 justify-center rounded-lg bg-white px-7 text-[16px] font-semibold text-[#0b1b47] hover:bg-white/90 sm:w-44">테스트 시작하기</UButton>
          <UButton to="/support/contact" size="xl" color="neutral" variant="outline" trailing-icon="i-tabler-arrow-right" class="h-12 justify-center rounded-lg bg-white/5 px-6 text-[16px] font-semibold text-white ring-white/25 hover:bg-white/10 sm:w-36">견적 문의</UButton>
        </div>

        <!-- 연결 도식: 우리 시스템 ↔ 바로빌(로고 심볼) ↔ 국세청·은행·카드사·통신사 -->
        <figure data-reveal data-reveal-delay="3" class="relative mx-auto mt-16 hidden h-[300px] max-w-[1080px] md:block" aria-label="우리 시스템(ERP·SaaS·쇼핑몰)이 바로빌 API를 거쳐 국세청·은행·카드사·통신사와 연결됩니다">
          <svg class="absolute inset-0 h-full w-full" viewBox="0 0 1080 300" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="hl" x1="0" x2="1"><stop offset="0" stop-color="#6d94ff" stop-opacity="0" /><stop offset="1" stop-color="#6d94ff" /></linearGradient>
              <linearGradient id="hr" x1="0" x2="1"><stop offset="0" stop-color="#00aeff" /><stop offset="1" stop-color="#00aeff" stop-opacity="0" /></linearGradient>
            </defs>
            <g stroke="url(#hl)" stroke-width="2"><path d="M190 70 C 330 70, 360 150, 470 150" /><path d="M190 150 H470" /><path d="M190 230 C 330 230, 360 150, 470 150" /></g>
            <g stroke="url(#hr)" stroke-width="2"><path d="M610 150 C 720 150, 740 45, 890 45" /><path d="M610 150 C 720 150, 750 115, 890 115" /><path d="M610 150 C 720 150, 750 185, 890 185" /><path d="M610 150 C 720 150, 740 255, 890 255" /></g>
            <g class="flow" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 14"><path d="M190 150 H470" stroke="#a5bdff" /><path d="M610 150 C 720 150, 750 115, 890 115" stroke="#7fe0ff" /><path d="M610 150 C 720 150, 740 255, 890 255" stroke="#7fe0ff" /></g>
          </svg>
          <div class="absolute left-0 top-0 flex h-full w-[190px] flex-col justify-between py-[46px]">
            <span v-for="s in ['ERP', 'SaaS', '쇼핑몰']" :key="s" class="node node-l">{{ s }}</span>
          </div>
          <p class="absolute left-0 -top-1 w-[190px] text-left font-mono text-[11px] tracking-[.08em] text-white/45">우리 시스템</p>
          <div class="absolute left-1/2 top-1/2 grid size-[156px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[28px] border border-white/20 bg-white/[.08] shadow-[0_0_0_10px_rgba(41,98,255,.08),0_0_80px_rgba(0,174,255,.35)] backdrop-blur-md">
            <CapsuleSymbol :size="72" />
            <span class="absolute -bottom-8 whitespace-nowrap font-mono text-[11px] tracking-[.12em] text-white/60">BAROBILL API</span>
          </div>
          <div class="absolute right-0 top-0 flex h-full w-[190px] flex-col justify-between py-[22px]">
            <span v-for="s in ['국세청', '은행', '카드사', '통신사']" :key="s" class="node node-r">{{ s }}</span>
          </div>
        </figure>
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

.node { display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 20px; border-radius: 14px; font-size: 15px; font-weight: 600; color: rgba(255,255,255,.9); background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); backdrop-filter: blur(8px); }
.node::before { content: ''; width: 6px; height: 6px; border-radius: 50%; }
.node-l { align-self: flex-start; } .node-l::before { background: #a5bdff; }
.node-r { align-self: flex-end; } .node-r::before { background: #00aeff; box-shadow: 0 0 0 4px rgba(0,174,255,.15); }
.flow path { animation: bb-flow 1.4s linear infinite; }
</style>
